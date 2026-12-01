# Module 08 notes

## My prediction

What does the screen show with the buggy version? →

## Explain it back

1. Draw (in text) the timeline of the race condition.
2. Why does each effect run get its own `ignore` variable?
3. In what order do things happen when `userId` changes from 1 to 2? (render, cleanup, effect...)
4. What's the difference between the `ignore` flag and `AbortController`?
5. Why is one `status` value better than separate `isLoading` / `isError` booleans?
