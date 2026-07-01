# TypeScript Advanced Assessment Write-Up

## 1. What does a generic constraint (`K extends keyof T`) buy you over `any`?

A generic constraint like `K extends keyof T` gives TypeScript a safe relationship between an object and one of its valid keys. It tells the compiler that `K` cannot be a random string. It must be one of the keys that actually exists on `T`. This means a function such as `getField(product, "price")` can return the correct type for that property, while `getField(product, "colour")` fails at compile time because `colour` is not a valid key.

Using `any` removes that protection. If the key and value are typed as `any`, TypeScript cannot warn me when I access a field that does not exist or pass the wrong value type. A generic constraint keeps the function reusable while still preserving type safety.

## 2. When would you use a mapped type vs a utility type like `Pick`?

I would use a utility type like `Pick`, `Omit`, `Partial`, or `Record` when the type transformation is common and already built into TypeScript. For example, `Pick<Product, "id" | "name">` is the best choice when I only need a small preview type from a larger object. It is clear, short, and easy for other developers to understand.

I would use a mapped type when I need a custom transformation that the built-in utility types do not directly provide. For example, if I want to turn every property of a type into a getter method, I need a mapped type with key remapping. Mapped types are more flexible because they allow me to loop through keys, change property modifiers, make fields nullable, or rename keys using template literal types.

## 3. What is the difference between `unknown` and `any`, and why is a type guard safer than a cast?

`any` disables TypeScript's type checking. Once a value is typed as `any`, I can call any method, access any property, or assign it anywhere, even if the operation is unsafe. This can hide bugs and defeat the purpose of using TypeScript.

`unknown` is safer because it forces me to check the value before using it. If a value comes from an API, user input, or `JSON.parse`, I do not know its real shape yet. Typing it as `unknown` makes me prove what it is through runtime checks.

A type guard is safer than a cast because it actually checks the value. A cast only tells TypeScript to trust me, even if the value is wrong at runtime. A type guard, such as `isUser(value): value is User`, checks whether the value is an object, whether it has an `id`, and whether the `email` field is a string. This gives both compile-time safety and runtime safety.

## 4. How does the `never` exhaustiveness check in the reducer protect you?

The `never` exhaustiveness check protects a reducer by making sure every possible action in a discriminated union is handled. In a reducer, actions such as `FETCH`, `RESOLVE`, `REJECT`, and `RESET` each have their own case. If all action types are handled, the default branch should be impossible to reach, so the action type becomes `never`.

If a new action is added later, for example `CANCEL`, but the reducer is not updated, the default branch will no longer receive `never`. TypeScript will then show an error. This protects the code from silently ignoring new actions and helps keep the reducer correct as the union grows.

In my understanding, this is useful because it turns future missing logic into a compile-time error instead of a runtime bug. It forces the developer to update the reducer whenever the action union changes.
