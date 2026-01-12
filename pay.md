# Universal Agent Payment Protocol (UAPP)

**Version:** 1.0.0
**Status:** Draft
**Last Updated:** 2026-01-12

## Abstract

The Universal Agent Payment Protocol (UAPP) is an open, HTTP-native protocol designed to enable seamless, secure, and autonomous payments between AI agents, services, and merchants. Built as an extension of HTTP/402 Payment Required semantics, UAPP provides a standardized way for agents to discover payment requirements, authenticate transactions, and settle payments across multiple networks (crypto and fiat) without human intervention.

## Table of Contents

- [Overview](#overview)
- [Key Principles](#key-principles)
- [Architecture](#architecture)
- [Protocol Specification](#protocol-specification)
- [Payment Flow](#payment-flow)
- [Network Support](#network-support)
- [Security](#security)
- [Extensions](#extensions)
- [Reference Implementations](#reference-implementations)

## Overview

UAPP enables AI agents to:
- **Discover** payment requirements for any service or API
- **Authenticate** and authorize payments autonomously
- **Execute** payments across multiple networks (crypto, fiat, stablecoins)
- **Verify** payment status before service delivery
- **Track** and audit all agent-initiated transactions

The protocol is designed to be:
- **HTTP-Native:** Uses standard HTTP headers and status codes
- **Network Agnostic:** Supports any blockchain or payment network
- **Agent-First:** Optimized for autonomous agent operations
- **Minimal Overhead:** Single request-response payment flow
- **Trustless:** No reliance on centralized payment processors
- **Extensible:** Supports custom payment schemes and extensions

## Key Principles

### 1. HTTP Integration
UAPP seamlessly integrates with existing HTTP infrastructure using standard headers:
- `402 Payment Required` status code
- `X-Payment-Required` header for payment requirements
- `X-Payment-Proof` header for payment verification
- `X-Payment-Settlement` header for transaction confirmation

### 2. Network Agnosticism
The protocol abstracts payment network details:
- Pluggable network adapters (EVM, SVM, Lightning, Fiat)
- Standardized payment payload format
- Network-agnostic verification process

### 3. Agent Autonomy
Agents operate independently:
- Self-managed wallets and keys
- Autonomous payment authorization
- Budget and rate-limiting controls
- Reputation and trust scoring

### 4. Minimal Trust
Reduces reliance on intermediaries:
- Direct agent-to-merchant payments
- Cryptographic verification
- Transparent settlement tracking
- Immutable audit trails

## Architecture

```
┌─────────────┐                    ┌──────────────┐
│   Agent     │                    │   Merchant   │
│             │                    │              │
│  - Wallet   │                    │  - Service   │
│  - Auth     │◄──────────────────►│  - API       │
│  - Budget   │    HTTP/402       │  - Pricing   │
└─────────────┘                    └──────────────┘
       │                                  │
       │                                  │
       ▼                                  ▼
┌─────────────┐                    ┌──────────────┐
│   Network   │                    │  Facilitator │
│             │                    │  (Optional)  │
│  - EVM      │                    │  - Verify    │
│  - SVM      │                    │  - Settle    │
│  - Fiat     │◄──────────────────►│  - Gasless   │
│  - Lightning│                    │              │
└─────────────┘                    └──────────────┘
```

### Components

#### Agent
AI entity that initiates payments:
- Manages wallet(s) and authentication
- Enforces budget limits and rate controls
- Signs payment payloads
- Maintains payment history and reputation

#### Merchant
Service or API provider that accepts payments:
- Defines payment requirements (amount, networks, schemes)
- Validates payment proofs
- Delivers services upon verification
- Sets pricing tiers and quotas

#### Facilitator (Optional)
Payment infrastructure provider:
- Verifies payment proofs off-chain
- Provides gasless transaction execution
- Offers payment routing optimization
- Supplies fiat on/off-ramps

#### Network
Payment settlement layer:
- EVM chains (Ethereum, L2s, etc.)
- SVM chains (Solana)
- Lightning Network
- Fiat payment processors (Stripe, PayPal)

## Protocol Specification

### 1. Payment Discovery

When an agent makes a request to a merchant without payment, the merchant responds with:

```http
HTTP/1.1 402 Payment Required
Content-Type: application/json
X-Payment-Required: eyJkYXRhIjoi...base64..."

{
  "error": "payment_required",
  "message": "This service requires payment",
  "payment_requirements": {
    "id": "req_abc123",
    "amount": "0.001",
    "currency": "ETH",
    "description": "Premium API access",
    "accepted_networks": [
      {
        "network": "evm",
        "chain_id": 1,
        "token_address": "0x0000000000000000000000000000000000000000"
      },
      {
        "network": "evm",
        "chain_id": 42161,
        "token_address": "0xaf88d065e77c8cC2239327C5EDb3A432268e5831"
      }
    ],
    "accepted_schemes": ["exact", "upto"],
    "expiration": "2026-01-12T12:00:00Z",
    "metadata": {
      "quota": "100 requests",
      "validity": "24 hours"
    }
  }
}
```

### PaymentRequirements Object

```typescript
interface PaymentRequirements {
  id: string;                    // Unique requirement ID
  amount: string;                // Payment amount
  currency: string;              // Currency/token symbol
  description?: string;          // Human-readable description
  accepted_networks: Network[];  // List of supported networks
  accepted_schemes: string[];    // Supported payment schemes
  expiration: string;           // ISO 8601 timestamp
  metadata?: Record<string, any>; // Additional metadata
}

interface Network {
  network: "evm" | "svm" | "lightning" | "fiat";
  chain_id?: number;            // Chain ID for EVM/SVM
  token_address?: string;      // Token contract address
  payment_method?: string;     // Payment method for fiat
  network_params?: any;         // Network-specific parameters
}
```

### 2. Payment Authentication

Agent selects a network and scheme, creates a signed payment payload:

```typescript
interface PaymentPayload {
  version: string;              // Protocol version
  requirement_id: string;      // Reference to PaymentRequirements.id
  agent_id: string;             // Agent's unique identifier
  timestamp: string;           // ISO 8601 timestamp
  nonce: string;                // Unique value to prevent replay
  network: Network;            // Selected network
  scheme: string;               // Payment scheme
  amount: string;              // Actual payment amount
  signature: string;           // Cryptographic signature
  metadata?: Record<string, any>;
}
```

**Signature Construction:**
```
sign_data = keccak256(
  abi.encode(
    version,
    requirement_id,
    agent_id,
    timestamp,
    nonce,
    network.chain_id,
    network.token_address,
    scheme,
    amount
  )
)
```

### 3. Payment Submission

Agent sends request with payment proof:

```http
POST /api/resource HTTP/1.1
Host: api.example.com
Content-Type: application/json
X-Payment-Proof: eyJkYXRhIjoi...base64..."

{
  "payment_proof": {
    "payload": PaymentPayload,
    "attestation": {
      "type": "onchain" | "offchain",
      "tx_hash": "0x...",           // For on-chain
      "facilitator_signature": "..." // For off-chain
    }
  },
  "request_data": { ... }  // Original request payload
}
```

### 4. Payment Verification

Merchant verifies the payment:

**Option A: On-chain Verification**
```typescript
async function verifyOnChain(paymentPayload: PaymentPayload): Promise<boolean> {
  // 1. Verify signature
  const isValid = await verifySignature(paymentPayload);

  // 2. Check transaction on blockchain
  const tx = await blockchain.getTransaction(paymentPayload.tx_hash);

  // 3. Verify amount and recipient
  if (tx.value !== paymentPayload.amount) return false;
  if (tx.to !== merchantAddress) return false;

  // 4. Check nonce (prevent replay)
  if (await isNonceUsed(paymentPayload.nonce)) return false;

  return true;
}
```

**Option B: Off-chain via Facilitator**
```http
POST /verify HTTP/1.1
Host: facilitator.example.com
Content-Type: application/json

{
  "payment_payload": PaymentPayload,
  "payment_requirements": PaymentRequirements,
  "verify_only": true
}
```

Response:
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "valid": true,
  "confidence": 0.99,
  "onchain_tx_hash": "0x...",
  "settlement_time": "2026-01-12T11:42:15Z"
}
```

### 5. Service Delivery

Upon successful verification, merchant delivers service:

```http
HTTP/1.1 200 OK
Content-Type: application/json
X-Payment-Settlement: eyJkYXRhIjoi...base64..."

{
  "data": { ... },  // Response data
  "quota_remaining": 99,
  "expires_at": "2026-01-13T12:00:00Z",
  "settlement_info": {
    "tx_hash": "0x...",
    "block_number": 18500000,
    "timestamp": "2026-01-12T11:42:15Z"
  }
}
```

## Payment Flow

### Standard Flow

```
1. Agent → Merchant: GET /api/resource
2. Merchant → Agent: 402 Payment Required
3. Agent: Selects network, signs payment
4. Agent → Merchant: POST /api/resource + X-Payment-Proof
5. Merchant: Verifies payment (direct or via facilitator)
6. Merchant: Delivers service
```

### Pre-Authorized Flow

```
1. Agent: Sends pre-authorized payment proof (session token)
2. Agent → Merchant: GET /api/resource + X-Session-Token
3. Merchant: Verifies session validity
4. Merchant: Delivers service
5. Merchant: Deducts from prepaid balance
```

### Subscription Flow

```
1. Agent: Purchases subscription (one-time payment)
2. Merchant: Returns subscription token
3. Agent: Uses token for subsequent requests
4. Merchant: Validates token and serves requests
```

## Network Support

### EVM Networks

```typescript
interface EVMNetwork extends Network {
  network: "evm";
  chain_id: number;
  token_address: string;
  gas_price?: string;
  gas_limit?: number;
}
```

**Supported Chains:**
- Ethereum Mainnet (1)
- Arbitrum (42161)
- Optimism (10)
- Polygon (137)
- Base (8453)
- And more...

### SVM Networks

```typescript
interface SVMNetwork extends Network {
  network: "svm";
  cluster: string;
  token_mint: string;
}
```

**Supported Chains:**
- Solana Mainnet
- Solana Devnet

### Lightning Network

```typescript
interface LightningNetwork extends Network {
  network: "lightning";
  invoice: string;
  payment_hash: string;
}
```

### Fiat Networks

```typescript
interface FiatNetwork extends Network {
  network: "fiat";
  payment_method: "card" | "bank_transfer" | "wallet";
  processor: "stripe" | "paypal" | "custom";
  processor_params: {
    payment_method_id?: string;
    customer_id?: string;
  };
}
```

## Security

### 1. Signature Verification
All payment payloads must be cryptographically signed:
- ECDSA (secp256k1) for EVM
- Ed25519 for SVM
- RSA/ECDSA for fiat processors

### 2. Nonce Management
- Each payment requires a unique nonce
- Merchants track used nonces
- Nonces expire after a configurable TTL

### 3. Rate Limiting
Agents enforce:
- Per-merchant spend limits
- Global budget controls
- Time-based rate limits

### 4. Replay Protection
- Timestamp validation
- Nonce uniqueness
- Transaction hash tracking

### 5. Privacy Considerations
- Agent IDs are pseudonymous
- Optional metadata encryption
- Payment amounts can be obfuscated

## Extensions

### Custom Schemes

Developers can extend the protocol with custom payment schemes:

```typescript
interface CustomScheme {
  name: string;
  version: string;
  validate: (payload: PaymentPayload) => Promise<boolean>;
  settle: (payload: PaymentPayload) => Promise<SettlementResult>;
}
```

**Example: Subscription Scheme**
```typescript
const subscriptionScheme: CustomScheme = {
  name: "subscription",
  version: "1.0.0",

  async validate(payload: PaymentPayload) {
    // Check subscription validity
    const sub = await getSubscription(payload.agent_id);
    return sub.valid_until > Date.now();
  },

  async settle(payload: PaymentPayload) {
    // Deduct from prepaid balance
    return { settled: true, remaining_quota: 100 };
  }
};
```

### Metadata Extensions

```typescript
interface PaymentMetadata {
  // Standard metadata
  quota?: number;
  validity?: string;

  // Custom extensions
  tier?: string;
  features?: string[];
  custom_field?: any;
}
```

## Reference Implementations

### TypeScript SDK

```typescript
import { UAPIClient } from '@uapp/sdk';

const client = new UAPIClient({
  agentId: 'agent_abc123',
  wallet: new EVMWallet(privateKey),
  budget: { max_per_day: '1.0', currency: 'ETH' }
});

// Make request with automatic payment handling
const response = await client.request('GET', 'https://api.example.com/data');
```

### Python SDK

```python
from uapp import UAPIClient

client = UAPIClient(
    agent_id="agent_abc123",
    wallet=EVMWallet(private_key),
    budget={"max_per_day": "1.0", "currency": "ETH"}
)

# Make request with automatic payment handling
response = await client.request("GET", "https://api.example.com/data")
```

## Compliance with Other Standards

UAPP is designed to interoperate with existing protocols:

- **UCP (Universal Commerce Protocol):** UAPP implements the payment layer compatible with UCP's commerce primitives
- **AP2 (Agent Payments Protocol):** UAPP extends AP2 with HTTP-native semantics
- **A2A (Agent-to-Agent):** UAPP supports direct agent-to-agent payments
- **MCP (Model Context Protocol):** UAPP can be used as a tool within MCP servers

## License

This specification is licensed under the MIT License.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## Acknowledgments

Inspired by:
- Coinbase x402 Protocol
- Google Universal Commerce Protocol (UCP)
- Agent Payments Protocol (AP2)
- Agent-to-Agent (A2A) Protocol
