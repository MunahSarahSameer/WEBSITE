# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\health.spec.js >> API contract validation
- Location: tests\api\health.spec.js:3:5

# Error details

```
SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('API contract validation', async ({ request }) => {
  4  |   const res = await request.get('/');
  5  | 
  6  |   expect(res.status()).toBe(200);
  7  | 
> 8  |   const body = await res.json();
     |                ^ SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
  9  |   expect(body.status).toBeDefined();
  10 | });
```