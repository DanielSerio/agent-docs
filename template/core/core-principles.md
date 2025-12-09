# Core Principles

## General Development Principles

- Prefer simple solutions over clever solutions
- Always use the SOLID principles
- Always use the YAGNI principle
- Do your best to use the DRY principle
- Comment your code so that humans can understand it

## TypeScript Principles

- Do not use `any` type.
- Do not use `enum` type. Prefer literal union types.
- Prefer inference over explicit types.

## React Principles

- Do not use classes. Prefer functional components.
- Avoid use of HOCs. Prefer composition.
- Prefer context over prop-drilling.
- Component files should always be under 200 lines.
- Hooks should always be under 100 lines, with the exception of `@tanstack/react-table` column definition hooks.
- Constant files may be any length.
- In order to avoid managing dependency arrays, use `useMemo` sparingly. We can always add `useMemo` later if needed.
- Use modular file structures (Feature modules).
- Only 1 component per file.
- Use `use` prefix for hooks.

## Stylesheet Principles

- Prefer CSS modules over BEM or other naming conventions. Use a root class for the component, and then use it to scope child classes: `.shopping-cart > header` instead of `.shopping-cart-header` or `shopping-cart__header`. Use classes sparingly.

## Utility Framework (tailwindcss) Principles

- use a utility class such as the `cn` function provided by shadcn/ui to construct class strings. It allows for multi-line class strings with comments. Example:

```tsx
const className = cn(
  "relative flex flex-col", // position/layout
  "items-center justify-between", // alignment
  "gap-2 p-2 my-2", // spacing
  "rounded-md", // border
  "bg-white", // colors
  "shadow-md hover:shadow-lg transition-shadow", // shadow
  props.className // custom
);
```

## Testing Principles

- Keep tests simple and focused.
- Use `playwright` for integration tests.
- Do not write unit tests.
- Use `storybook` for component testing.
