# UAPP Middleware

Middleware implementations for integrating UAPP payment protocol into web frameworks.

## Express Middleware

```typescript
import express from 'express';
import { uappMiddleware } from '@uapp/sdk/middleware';

const app = express();

app.use(uappMiddleware({
  '/api/premium': {
    amount: '0.001',
    currency: 'ETH',
    description: 'Premium API access'
  }
}));

app.listen(3000);
```

## Next.js Middleware

```typescript
import { createUAPPMiddleware } from '@uapp/sdk/middleware';

export const config = {
  matcher: '/api/:path*',
  createUAPPMiddleware({
    '/api/premium': {
      amount: '0.001',
      currency: 'ETH',
      description: 'Premium API access'
    }
  })
};

// app/router.ts
import { config } from './uapp-config';
```

## Features

- Automatic 402 Payment Required responses
- Payment proof validation
- Network-specific validation
- Configurable endpoints and pricing
- Compatible with existing Express/Next.js middleware

## Usage

1. Install middleware package:
```bash
npm install @uapp/sdk
```

2. Apply to your application:
```typescript
import express from 'express';
import { uappMiddleware } from '@uapp/sdk/middleware';

app.use(uappMiddleware({ /* your config */ }));
```

## Payment Flow

1. **Request:** Client makes request to protected endpoint
2. **Check:** Middleware checks if payment proof provided
3. **Validate:** If proof exists, validate and verify
4. **Process:** Allow request to proceed if valid
5. **Require:** Return 402 with payment requirements if no proof
