---
title: "Power Apps User-Defined Functions: How to Create and Use Them"
summary: "Power Apps user-defined functions are typed, reusable Power Fx formulas in App.Formulas. How to create them, write behavior UDFs with Void, and their limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-fx-user-defined-functions, power-apps, power-fx, canvas-app, power-apps-component-library]
video: 1NFcMHDRSVQ
video_title: "Power Apps User Defined Functions: No More Copy-Paste!"
video_date: 2026-12-06
keypoints:
  - "A user-defined function is a named Power Fx formula with typed parameters and a typed return value, defined in the Formulas property of the App object."
  - "Microsoft announced user-defined functions in Power Apps as generally available on September 2, 2025, and version 2508.3 removed the preview switch."
  - "User-defined functions depend on the new analysis engine, which is enabled by default for new apps."
  - "Behavior user-defined functions wrap their body in curly braces and use the Void return type when they return no value."
  - "User-defined types, which let a function take or return records and tables, became generally available in May 2026."
  - "Recursion isn't supported yet, and record arguments can't contain fields that aren't in the parameter's type definition."
  - "A user-defined function belongs to one app. Sharing logic across apps needs a component library instead."
faq:
  - q: "Do I need to turn on a setting to use user-defined functions in Power Apps?"
    a: "For new apps, no. User-defined functions depend on the new analysis engine, and Microsoft says that switch is on by default for new apps. For an existing app, check that the new analysis engine switch is on in the app's settings."
  - q: "Can a user-defined function return a table or a record?"
    a: "Yes, if you give it a matching return type. Microsoft's example declares a table type with the Type function and returns a filtered table. User-defined types became generally available in May 2026 and are on by default for new apps from Power Apps Studio version 3.26044; in an existing app, turn on User-defined types under Settings > Updates > New."
  - q: "Can I call Patch, Set or Notify inside a user-defined function?"
    a: "Only in a behavior user-defined function. Wrap the body in curly braces, separate the steps with semicolons and use Void as the return type if nothing comes back. A function without braces must stay declarative."
  - q: "Are user-defined functions the same as named formulas?"
    a: "No. A named formula is a name for one value, such as UserEmail = User().Email, and takes no inputs. A user-defined function adds parameters, so one definition covers every input you pass to it. Both live in App.Formulas."
  - q: "What happens if I pass the wrong type to a user-defined function?"
    a: "Power Apps flags it as an error while you build the app, because every parameter is typed. Records are checked more strictly than in other parts of Power Fx: a record with a field that isn't in the parameter's type is rejected."
---

Power Apps user-defined functions are reusable Power Fx formulas with a name, typed parameters and a typed return value. You create one in the Formulas property of the App object, for example `FtoC( f: Number ) : Number = (f - 32) / 1.8;`, and call it from any screen of the canvas app. Microsoft announced them as generally available in September 2025, so they are supported in production apps.

## What are user-defined functions in Power Apps?

A user-defined function (UDF) is your own Power Fx function that takes parameters and returns a value, just like built-in functions such as `If`, `Text` or `Filter`. Microsoft Learn describes them as an extension of named formulas that adds parameters and supports behavior formulas.

The problem they solve is copy-paste logic. If the same status-to-color rule sits in three galleries, a change means finding all three. Miss one and the app shows two colors for the same status. With a UDF the rule exists once, and every control calls it by name.

| Construct | Takes parameters | Side effects allowed | Typical use |
|---|---|---|---|
| Named formula | No | No | A fixed or derived value, such as the current user's email |
| User-defined function | Yes, typed | No | A calculation reused with different inputs |
| Behavior user-defined function | Yes, typed | Yes, inside `{ }` | A repeated action, such as add a record and notify |
| Global variable (`Set`) | No | Yes | State that changes while the app runs |

For the language basics behind all four, see [What is Power Fx?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/).

## How do you create a user-defined function in Power Apps?

Select the App object at the top of the Tree view in Power Apps Studio, choose the Formulas property in the property list, and type the definition. Each definition ends with a semicolon.

Microsoft's GA announcement uses this example:

```
FtoC( f: Number ) : Number = (f - 32) / 1.8;
```

The documented syntax has four parts:

1. **Function name:** required. Pick a name that says what it does, such as `DiscountTotal` or `StatusColor`.
2. **Parameters:** a name and a type for each input, such as `f: Number`. The type can be a built-in data type, a data source name, or a type defined with the `Type` function.
3. **Return type:** required, after the colon.
4. **Formula:** required, after the equal sign. It is ordinary Power Fx.

You then call it like any built-in function. Set a label's Text property to `FtoC( Slider1.Value )`, and the label recalculates as the slider moves.

### Do user-defined functions need a setting turned on?

User-defined functions depend on the new analysis engine. Microsoft's GA post says the UDF switch was merged into the new analysis engine switch, which is enabled by default for new apps, and that version 2508.3 removed the separate preview switch.

## How do you write a behavior user-defined function?

A behavior user-defined function performs actions such as `Set`, `Collect` or `Notify`. You wrap the body in curly braces, chain the steps with semicolons, and use `Void` as the return type when the function returns nothing.

Microsoft's announcement shows an `AddSale( customer: Text, amount: Number ) : Void = { ... };` function that adds a record to a collection and calls `Notify`. A button's OnSelect then calls `AddSale( ... )`, and every button that saves a sale shares the same behavior.

Microsoft Learn adds a detail that is easy to miss: execution doesn't stop at an error. In its `Spend` example, the `If` function prevents the variable updates after `Error` is called. Use `If` or `IfError` to guard the steps that must not run after a failure.

My recommendation: write calculating functions first. Microsoft's own advice is "Declarative is always best," so use behavior UDFs only when you must. A handful of behavior functions is fine; an app where dozens of them change state is hard to trace.

## What are the limits of user-defined functions in Power Apps?

User-defined functions are scoped to one app, don't support recursion and are strict about types.

- **No recursion:** Microsoft Learn states recursion isn't yet supported.
- **Strict record matching:** the fields of a record argument must be a subset of the type definition. Learn's example `IsGenre( { Title: "My Book", Published: 2001 }, "Fiction" )` fails because `Published` isn't in the type.
- **Every parameter and the result must be typed.** This catches wrong inputs while you build, but you can't leave types out.
- **Functions without braces stay declarative:** a function without curly braces can't call `Set` or `Notify`.
- **Typed records and tables need user-defined types:** you declare them with `:=` and the `Type` function, for example `Book := Type( { Title: Text, Author: Text } )`. Microsoft announced user-defined types as generally available in May 2026. They are on by default for new apps from Power Apps Studio version 3.26044; for an existing app, enable them under Settings > Updates > New > User-defined types.

### Can you share user-defined functions across apps?

No. A user-defined function lives in the App.Formulas of one app. To reuse logic in several apps, Microsoft points to enhanced component properties (generally available since May 2026), which make sharing logic across apps possible through a [component library](https://www.m365.fm/entity/power-apps-component-library/).

My rule of thumb: if the same rule appears on two screens of one app, make it a UDF. If it appears in two apps, consider a component library or move the rule into the data layer.

## When should you use a user-defined function instead of copy-paste?

Use a user-defined function whenever the same logic appears in more than one place in the app. Good candidates:

- Status-to-color or status-to-icon mappings
- Discount or tax rules, for example 10 percent off for regular and 20 percent for loyalty customers
- Text formatting such as currency or names
- Validation, for example checking that an email address looks right with `IsMatch`
- Repeated actions such as save and notify, as behavior UDFs

Microsoft also notes that UDFs help Power Apps Studio load and save apps faster. If you are already cleaning up App.OnStart, combine both steps; see [fixing slow Power Apps canvas apps](https://www.m365.fm/community/u/mirko-p/blog/fix-slow-power-apps-canvas-app-lag-and-memory/). Excel users will recognize the pattern from the Name Manager, covered in [Power Fx vs Excel formulas](https://www.m365.fm/community/u/mirko-p/blog/power-fx-vs-excel-formulas-differences/).

Start small: open your largest app, search for the formula you have pasted most often, and turn it into your first UDF. Test it in a single label with fixed inputs before you replace the copies.

## Sources

- https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app
- https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-apps-user-defined-functions-ga/
- https://www.microsoft.com/en-us/power-platform/blog/power-apps/user-defined-functions-user-defined-types-and-enhanced-component-properties-move-forward/
- https://www.microsoft.com/en-us/power-platform/blog/power-apps/power-fx-user-defined-types-generally-available/
