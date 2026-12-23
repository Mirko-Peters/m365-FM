---
title: "Circuit Breaker in .NET: Set Up Resilient HttpClient Calls"
summary: "Circuit breaker in .NET: add AddStandardResilienceHandler to HttpClient, then tune timeouts, thresholds and concurrency limits for each dependency."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [circuit-breaker-pattern, bulkhead-pattern, retry-pattern, microservices, dotnet, asp-net-core]
video: CdYwsQX4Hog
video_title: "Why Your Microservices Are Turning the Cloud Toxic"
video_date: 2026-12-05
keypoints:
  - "A circuit breaker temporarily blocks calls to a remote service after failures reach a threshold, instead of repeating calls that are likely to fail."
  - "In .NET, AddStandardResilienceHandler adds a rate limiter, total timeout, retry, circuit breaker and attempt timeout to an HttpClient."
  - "The default circuit breaker opens at a 10% failure ratio, but only after at least 100 calls within a 30-second sampling window."
  - "A slow response counts as a failure only when it exceeds the attempt timeout, which defaults to 10 seconds in the standard handler."
  - "DisableForUnsafeHttpMethods turns off retries for POST, PATCH, PUT, DELETE and CONNECT requests."
  - "Microsoft.Extensions.Http.Polly is deprecated; use Microsoft.Extensions.Http.Resilience for HttpClient instead."
faq:
  - q: "Is Polly still needed for a circuit breaker in .NET?"
    a: "Yes, but you rarely configure it from scratch. Microsoft.Extensions.Http.Resilience uses Polly strategies and gives HttpClient a preconfigured pipeline. The older Microsoft.Extensions.Http.Polly package is deprecated, so replace AddPolicyHandler code when you next touch it."
  - q: "Can I use a circuit breaker for calls that don't use HttpClient?"
    a: "Yes. The Microsoft.Extensions.Resilience package lets you register a named pipeline with AddResiliencePipeline and run any code through it with ExecuteAsync. First check whether the client library already retries on its own, because layered retries add long delays."
  - q: "Does the standard resilience handler work with gRPC clients?"
    a: "Yes, with a current package. With Grpc.Net.ClientFactory 2.63.0 or earlier, adding the standard resilience or hedging handler can cause a runtime exception. Microsoft recommends version 2.64.0 or later."
  - q: "Why did my Application Insights telemetry disappear after adding resilience?"
    a: "This is a known issue with .NET Application Insights 2.22.0 or lower when resilience is registered first. Update to 2.23.0 or higher, or call AddApplicationInsightsTelemetry before you register the resilience handler."
  - q: "Do I need a circuit breaker if I use queues between services?"
    a: "Often not. Microsoft notes that message-driven and event-driven architectures often route failed messages to a dead letter queue, and that built-in failure isolation and retries are often sufficient. A message handler that calls a slow HTTP API still needs a timeout on that call."
---

To add a circuit breaker in .NET, install `Microsoft.Extensions.Http.Resilience` and call `AddStandardResilienceHandler()` on your `HttpClient` registration. The handler is built on Polly and combines a circuit breaker with timeouts, retries and a concurrency limit. Then tune the values for each dependency, because the defaults react late to slow services and may never trip on low traffic.

## What is a circuit breaker in .NET?

A [circuit breaker](https://www.m365.fm/entity/circuit-breaker-pattern/) is a resilience pattern that temporarily blocks calls to a remote service after failures reach a threshold. The caller fails fast, and the struggling service gets time to recover.

It has three states:

- **Closed:** calls go through and failures are counted.
- **Open:** calls fail immediately without reaching the service.
- **Half-open:** a limited number of test calls go through (Polly sends one probe). Success closes the circuit; a failure opens it again.

When a service responds slowly, each waiting request keeps resources such as pooled connections busy. Microsoft describes how this exhaustion can spread to other consumers as a cascading failure. A slow dependency can therefore do more damage than one that rejects calls at once.

## How do you add a circuit breaker in .NET with HttpClient?

1. Install the package: `dotnet add package Microsoft.Extensions.Http.Resilience`.
2. Register one named or typed client per dependency.
3. Attach the handler and set values that match that dependency.

```csharp
using Microsoft.Extensions.Http.Resilience;

builder.Services
    .AddHttpClient("catalog", c =>
        c.BaseAddress = new Uri("https://catalog.example.com"))
    .AddStandardResilienceHandler(options =>
    {
        options.AttemptTimeout.Timeout = TimeSpan.FromSeconds(2);
        options.TotalRequestTimeout.Timeout = TimeSpan.FromSeconds(5);

        options.Retry.MaxRetryAttempts = 1;
        options.Retry.Delay = TimeSpan.FromMilliseconds(200);
        options.Retry.DisableForUnsafeHttpMethods();

        options.CircuitBreaker.FailureRatio = 0.3;
        options.CircuitBreaker.MinimumThroughput = 20;
        options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(30);
        options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(10);

        options.RateLimiter.DefaultRateLimiterOptions.PermitLimit = 50;
    });
```

These numbers are my example for an optional read-only service, not Microsoft recommendations. Derive yours from measured traffic.

`DisableForUnsafeHttpMethods()` switches off retries for POST, PATCH, PUT, DELETE and CONNECT. That matters because a service may process a request and then fail to send the response, so a retry could run the operation twice. The package source still marks the class behind this method as experimental, so check it when you upgrade.

Use one resilience handler per client. Microsoft advises against stacking them. For a different combination, use `AddResilienceHandler`.

## Retry, circuit breaker, bulkhead or timeout: which one do you need?

You usually need all four. A circuit breaker handles faults that last; a retry handles brief ones.

| Pattern | Problem it solves | What goes wrong without it | In the .NET standard handler |
|---|---|---|---|
| Timeout | A call that waits too long | Slow calls pile up | Attempt timeout and total timeout |
| Retry | A brief, random fault | Users see errors that a second try would fix | Retry with exponential backoff and jitter |
| Circuit breaker | A fault that lasts | Every request waits for the same failure | Circuit breaker |
| Bulkhead | One dependency using up shared capacity | Unrelated features fail too | Rate limiter (concurrency limit) |

[Retries](https://www.m365.fm/entity/retry-pattern/) are the risky one. Microsoft calls this failure mode a retry storm: frequent client retries can stop a busy service from recovering. My rule of thumb: if you can't explain why the second attempt would succeed, don't retry.

## What are the default circuit breaker settings, and when should you change them?

The standard handler runs five strategies, from outermost to innermost. The defaults suit busy services.

| Order | Strategy | Default | When I would change it |
|---|---|---|---|
| 1 | Rate limiter | 1,000 concurrent requests, no queue | Lower it for optional dependencies |
| 2 | Total timeout | 30 seconds | Lower it when a user is waiting |
| 3 | Retry | 3 retries, 2-second base delay, exponential, jitter | Reduce it for user-facing calls |
| 4 | Circuit breaker | 10% failures, 100 calls minimum, 30-second window, 5-second break | Lower the minimum on low traffic |
| 5 | Attempt timeout | 10 seconds | Set it slightly above normal slow responses |

Three consequences:

- **Low traffic keeps the circuit closed.** If fewer calls than `MinimumThroughput` happen in the window, the failure ratio is ignored, even if every call failed. A client that makes 40 attempts in 30 seconds, retries included, never opens the default breaker.
- **Slow is not failed.** With default settings, a response after nine seconds is still a success. The attempt timeout turns slowness into a failure that the breaker can count, so set it first.
- **Retries feed the breaker.** The breaker sits inside the retry strategy, so it sees each attempt, not each user request.

The handler also validates your values. The sampling duration must be at least twice the attempt timeout, and the attempt timeout can't exceed the total timeout.

## How do you handle an open circuit and isolate slow services?

Give each dependency its own client, its own limits and a defined fallback. A [bulkhead](https://www.m365.fm/entity/bulkhead-pattern/) isolates parts of an application into pools, so that one failing part doesn't take the rest with it.

- **Separate clients.** Identity, payments and search behave differently, so they need different timeouts and thresholds.
- **Separate breakers per host.** If one client calls several hosts, add `.SelectPipelineByAuthority()` to the resilience handler. Each combination of scheme, host and port then gets its own breaker.
- **A concurrency limit.** With a permit limit of 50 and no queue, the 51st concurrent call is rejected at once.
- **A fallback.** An open circuit throws `BrokenCircuitException`. Catch it with the other failure types:

```csharp
using Polly.CircuitBreaker;
using Polly.RateLimiting;
using Polly.Timeout;

// inside your async method
try
{
    return await client.GetFromJsonAsync<List<Item>>("/recommendations", ct) ?? [];
}
catch (Exception ex) when (ex is BrokenCircuitException
    or TimeoutRejectedException
    or RateLimiterRejectedException
    or HttpRequestException)
{
    return []; // the page works without recommendations
}
```

An empty list is fine for recommendations and wrong for an account balance. My recommendation: let the product owner decide, per feature, between cached data, a partial response, a queue and a clear error.

If two services fail together whenever one is slow, the boundary itself may be wrong. Compare a [modular monolith with microservices](https://www.m365.fm/community/u/mirko-p/blog/modular-monolith-vs-microservices-dotnet/) before you add more resilience code.

## How do you test and monitor a circuit breaker?

Slow the dependency down on purpose in a test environment and check that the rest of the application stays responsive. Polly's `AddChaosLatency(0.1, TimeSpan.FromSeconds(30))` delays 10% of calls by 30 seconds. Place it last in a custom `AddResilienceHandler` pipeline, so the timeout and breaker see the delay.

For monitoring, collect the `Polly` meter. The counter `resilience.polly.strategy.events` reports events such as `OnCircuitOpened`, `OnRetry`, `OnTimeout` and `OnRateLimiterRejected`. I would alert on opened circuits and on a rising timeout rate, because CPU and health checks can look normal while requests are stuck waiting.

## When should you not use a circuit breaker?

Skip it for local in-memory resources, where it only adds overhead, and don't use it as a substitute for exception handling in business logic. Microsoft also lists cases where a service mesh or load balancer already handles failure recovery.

My recommendation for a first step: take one critical service, list every outbound call, and write down five values for each: timeout, retry rule, breaker threshold, concurrency limit and fallback. Any call without a timeout is where I would start.

## Sources

- [Build resilient HTTP apps (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience)
- [Introduction to resilient app development (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/resilience/)
- [Circuit Breaker pattern (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
- [Bulkhead pattern (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead)
- [Retry pattern (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [Retry Storm antipattern (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/)
- [Circuit breaker resilience strategy (Polly documentation)](https://www.pollydocs.org/strategies/circuit-breaker.html)
- [Rate limiter resilience strategy (Polly documentation)](https://www.pollydocs.org/strategies/rate-limiter.html)
- [Latency chaos strategy (Polly documentation)](https://www.pollydocs.org/chaos/latency.html)
- [Telemetry (Polly documentation)](https://www.pollydocs.org/advanced/telemetry.html)
- [HttpRetryStrategyOptionsExtensions source code (GitHub, dotnet/extensions)](https://github.com/dotnet/extensions/blob/main/src/Libraries/Microsoft.Extensions.Http.Resilience/Polly/HttpRetryStrategyOptionsExtensions.cs)
- [HttpStandardResilienceOptionsCustomValidator source code (GitHub, dotnet/extensions)](https://github.com/dotnet/extensions/blob/main/src/Libraries/Microsoft.Extensions.Http.Resilience/Resilience/Internal/Validators/HttpStandardResilienceOptionsCustomValidator.cs)
