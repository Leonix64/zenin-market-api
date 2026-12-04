# Conventions

| What                                           | Style            | Example                         |
| ---------------------------------------------- | ---------------- | ------------------------------- |
| Variables, functions, JSON and Mongo fields    | camelCase        | `calcWeightTotal`, `priceCents` |
| Classes, types, interfaces, Angular components | PascalCase       | `ProductService`                |
| True constants                                 | UPPER_SNAKE_CASE | `MAX_LABEL_TOTAL_CENTS`         |
| File names                                     | kebab-case       | `product-grid.ts`               |
| String enum values                             | lowercase        | `"weight"`, `"clerk"`           |

Names must explain themselves: no one-letter names (`i` is allowed in loops).
The linter enforces the format. Reviewers check that the names make sense.
