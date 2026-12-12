---
title: "Cross-Cutting Concerns in ASP.NET Core: Middleware vs Filters"
summary: "Cross-cutting concerns in ASP.NET Core belong in middleware, filters or decorators, not controllers. Which one fits auth, logging, validation and errors."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [asp-net-core, dotnet, csharp, minimal-apis, owasp]
video: EreQIKoW-Ug
video_title: "Why Dirty Code Always Wins Until It Doesn’t Cross‑Cutting Concerns, Middleware, Decorators & How T"
video_date: 2026-12-03
keypoints:
  - "A cross-cutting concern is behavior every endpoint needs but no business rule owns: authentication, logging, validation, exception handling, telemetry."
  - "ASP.NET Core middleware runs for every request in a fixed order and can short-circuit the pipeline before any controller code runs."
  - "Filters run inside the MVC or endpoint pipeline and see action arguments and results, which middleware does not."
  - "Microsoft recommends UseExceptionHandler for central error handling and exception filters only when handling differs per action."
  - "A fallback authorization policy that requires an authenticated user protects new endpoints that carry no authorization metadata."
  - "Decorators wrap a service class behind its interface, so logging or retries apply to domain logic outside the HTTP pipeline."
faq:
  - q: "What is the difference between middleware and filters in ASP.NET Core?"
    a: "Middleware runs for every request in the app pipeline and only sees the HttpContext. Filters run later, inside the MVC or endpoint pipeline, and can see action or handler arguments and results. Use middleware for request-wide concerns and filters when you need that action context."
  - q: "Should logging go into middleware or a filter?"
    a: "Request-level logging such as path, status code and duration belongs in middleware, for example the built-in HTTP logging middleware. Logging that needs the bound action arguments or the action result belongs in an action or endpoint filter. Logging inside a domain service belongs in a decorator."
  - q: "Do action filters work with Minimal APIs?"
    a: "Minimal APIs don't use MVC action filters. They use endpoint filters instead, added with AddEndpointFilter or by implementing IEndpointFilter. Endpoint filters can also be added to a whole route group with MapGroup, which gives the same result as adding them to each endpoint."
  - q: "Is a decorator better than middleware?"
    a: "Neither is better; they work at different layers. Middleware sees HTTP requests, a decorator sees calls to one service interface. Use a decorator when the same service is called from controllers, background jobs or message handlers and the concern must apply everywhere."
  - q: "Can too much centralization hurt?"
    a: "Yes. Each extra layer is code a new developer has to find before they understand why a request failed. Centralize concerns that repeat across many endpoints and keep one-off checks next to the code they protect."
---

Cross-cutting concerns in ASP.NET Core are things like authentication, logging, validation and exception handling that every endpoint needs but no business rule owns. Put request-wide concerns into middleware, concerns that need action arguments or results into filters, and concerns around a domain service into decorators. Controllers then contain only business intent.

The cost of skipping this shows up slowly. A controller that should read "create customer" ends up reading "check auth, validate, log, try, call, catch, log again". Every copy of that code is one more place a rule change can be missed.

## What are cross-cutting concerns in ASP.NET Core?

A cross-cutting concern is a requirement that cuts across many endpoints and layers instead of belonging to one feature. Microsoft's filter documentation names error handling, caching, configuration, authorization and logging as typical examples, and states that filters avoid duplicating code.

Typical candidates:

- Authentication and authorization
- Request and audit logging, telemetry
- Input validation
- Exception handling and error responses
- Caching and rate limiting

The telltale signs that these have leaked into your business code: a method longer than one screen, the same `if` check copied into several endpoints, and more log lines than business lines.

## Middleware vs filters vs decorators: which one should you use?

Use middleware for everything that applies to the HTTP request as a whole, filters for anything that needs MVC or endpoint context, and decorators for behavior around a service that is also called outside HTTP.

| Mechanism | Runs | Sees | Best for |
|---|---|---|---|
| Middleware | Every request, in pipeline order | `HttpContext` only | Authentication, authorization, exception handling, HTTP logging, CORS |
| Action / resource filters (MVC) | Around controller actions | Action arguments, model state, results | Validation tied to models, action-specific logging, caching |
| Endpoint filters (Minimal APIs) | Around a route handler or route group | Handler arguments, result | Validation, logging, API version checks |
| Exception filters | After model binding and action filters | Exceptions from MVC actions | Error handling that differs per action |
| Decorator | Around one service interface | Method parameters and return values | Logging, retries, timing in domain services |

My rule of thumb: if the concern only needs the URL, headers and user, it goes in middleware. If it needs the bound model, it goes in a filter. If it should also run when a background job calls the service, it goes in a decorator.

## How does ASP.NET Core middleware handle cross-cutting concerns?

Middleware is software assembled into the app pipeline that handles requests and responses. Each component decides whether to pass the request to the next one and can do work before and after it. A component that does not pass the request on short-circuits the pipeline.

Order matters. Microsoft's recommended order puts exception handling first, then HTTPS redirection, routing, authentication and authorization, before the endpoints run. Because the exception handler sits at the top, it catches exceptions thrown in every component after it.

A trimmed `Program.cs` with the cross-cutting pieces in the recommended order:

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddHttpLogging(o => { });
builder.Services.AddAuthentication();
builder.Services.AddAuthorizationBuilder()
    .SetFallbackPolicy(new AuthorizationPolicyBuilder()
        .RequireAuthenticatedUser()
        .Build());

var app = builder.Build();

app.UseExceptionHandler();   // first: catches exceptions from everything below
app.UseHttpsRedirection();
app.UseHttpLogging();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.Run();
```

Three built-in pieces remove most inline boilerplate:

1. **Exception handling:** `UseExceptionHandler` catches and logs unhandled exceptions. With `AddExceptionHandler<T>` you register `IExceptionHandler` implementations that handle known exceptions in one place; they are called in registration order until one returns `true`. `AddProblemDetails` produces standard problem details responses.
2. **Secure by default:** a fallback authorization policy built with `RequireAuthenticatedUser()` and set via `SetFallbackPolicy` applies to every endpoint that has no authorization metadata. Public endpoints opt out with `[AllowAnonymous]` or `AllowAnonymous()`. Static files served before the authorization middleware are not covered.
3. **HTTP logging:** `AddHttpLogging` and `UseHttpLogging` log request and response properties, headers and, if enabled, bodies and duration. Microsoft warns that it can reduce performance, especially with bodies, and can capture personal data.

My recommendation: start the cleanup with authentication. The fallback policy turns "someone forgot the `[Authorize]` attribute" from a security bug into a non-event. The [OWASP Top 10 for .NET developers](https://www.m365.fm/community/u/mirko-p/blog/owasp-top-10-2025-for-dotnet-developers/) shows why broken access control is the risk to fix first.

## When should you use filters instead of middleware?

Use filters when the concern needs runtime context that middleware does not have. Microsoft describes resource filters as working like middleware, with one difference: filters are part of the MVC runtime and have access to its context and constructs.

MVC filters run in stages: authorization filters first, then resource filters, then action filters around the action method, exception filters, and result filters around the action result. They can be applied globally, to a controller or to a single action; global filters surround controller filters, which surround action filters. `[ServiceFilter]` and `[TypeFilter]` let filters take dependencies from dependency injection.

Two limits apply. Action filters are not supported in Razor Pages, which use page filters instead. Microsoft also says to prefer middleware for exception handling, using exception filters only where handling differs per action.

## How do you add validation and logging to Minimal APIs?

For [Minimal APIs](https://www.m365.fm/entity/minimal-apis/), use endpoint filters and the built-in validation. An endpoint filter runs before and after the route handler, can inspect and change arguments, and can return early, for example with `Results.Problem(...)`.

Register a filter with `AddEndpointFilter` on a single endpoint or on a route group created with `MapGroup`. Adding a filter to a group behaves the same as adding it to every endpoint in the group. Several filters on one endpoint nest: the code before `next` runs first-in, first-out, the code after `next` in reverse.

For validation, `builder.Services.AddValidation()` enables automatic validation of supported parameters before the handler runs. Microsoft notes this API isn't supported for MVC or Razor Pages, which keep their own model validation.

## When is a decorator the right pattern?

A decorator is a class that implements the same interface as the service it wraps and adds behavior before or after delegating to it. An `IInvoiceCalculator` stays focused on calculation; a `LoggingInvoiceCalculator` implements the same interface, logs start and finish, and calls the inner instance.

Use decorators when the concern belongs to the service, not to HTTP: the same calculation might run from a controller, a queue consumer and a nightly job. You register the decorator in dependency injection so consumers receive the wrapped instance without knowing it. The built-in container has no dedicated decorator method, so a factory registration does the wrapping:

```csharp
builder.Services.AddScoped<InvoiceCalculator>();
builder.Services.AddScoped<IInvoiceCalculator>(sp =>
    new LoggingInvoiceCalculator(
        sp.GetRequiredService<InvoiceCalculator>(),
        sp.GetRequiredService<ILogger<LoggingInvoiceCalculator>>()));
```

On balance, centralize a concern only when it appears in several places. Wrapping a single one-off check in its own pattern adds a layer someone has to find, without removing any duplication.

## Sources

- https://learn.microsoft.com/aspnet/core/mvc/controllers/filters
- https://learn.microsoft.com/aspnet/core/fundamentals/middleware/
- https://learn.microsoft.com/aspnet/core/fundamentals/error-handling
- https://learn.microsoft.com/aspnet/core/security/authorization/policies
- https://learn.microsoft.com/aspnet/core/fundamentals/http-logging/
- https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis/min-api-filters
- https://learn.microsoft.com/aspnet/core/fundamentals/minimal-apis/route-handlers
- https://learn.microsoft.com/aspnet/core/validation/overview
