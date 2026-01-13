# UAPP SDK

Universal Agent Payment Protocol SDK for TypeScript/JavaScript.

## Installation

```bash
npm install @uapp/sdk
```

## Quick Start

```typescript
import { UAPPPClient } from '@uapp/sdk';

const client = new UAPPPClient({
  agentId: 'agent_abc123',
  wallet: {
    privateKey: '0x...',
    type: 'evm',
    chainId: 1
  },
  budget: {
    max_per_day: '1.0',
    currency: 'ETH'
  }
});

// Make request with automatic payment handling
const response = await client.request('GET', 'https://api.example.com/data');
```

## API Reference

See [types.ts](./common/types.ts) for complete type definitions.

## License

MIT
