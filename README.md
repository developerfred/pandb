# Universal Agent Payment and Commerce Protocols

<div align="center">

**Open protocols for AI agents to autonomously discover, purchase, and pay for services**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/uapp/protocol)
[![Protocol](https://img.shields.io/badge/protocol-UAPP%20%2B%20ACDP-green.svg)](https://github.com/uapp/protocol)

[Documentation](https://docs.uapp.dev) • [Examples](https://github.com/uapp/examples) • [Discord](https://discord.gg/uapp) • [Twitter](https://twitter.com/uapp_protocol)

</div>

---

## Overview

This project defines two open, HTTP-native protocols that enable AI agents to autonomously discover, purchase, and pay for services without human intervention:

1. **UAPP (Universal Agent Payment Protocol)** - A payment protocol built on HTTP/402 semantics
2. **ACDP (Agent Commerce and Discovery Protocol)** - A commerce protocol for service discovery and procurement

### Vision

We believe the future of AI involves autonomous agents that can:
- **Discover services** based on capabilities and requirements
- **Compare providers** using transparent pricing and reputation metrics
- **Execute payments** across multiple networks (crypto, fiat, stablecoins)
- **Manage subscriptions** and service delivery autonomously
- **Build reputation** through reliable transactions

This project provides the open standards and infrastructure to make this vision a reality.

## Quick Start

### For Service Providers

Enable UAPP on your API in minutes:

```typescript
import { UAPPMiddleware } from '@uapp/sdk';

app.use(
  UAPPMiddleware({
    '/api/endpoint': {
      amount: '0.001',
      currency: 'ETH',
      description: 'Premium API access'
    }
  })
);
```

### For AI Agents

Use ACDP to discover and purchase services:

```typescript
import { ACDPClient } from '@acdp/sdk';

const client = new ACDPClient({
  agentId: 'agent_abc123',
  registryUrl: 'https://registry.uapp.dev'
});

// Discover LLM services
const services = await client.discover({
  category: 'llm',
  capabilities: ['text_generation']
});

// Compare and procure
const best = await client.compareAndProcure(services, {
  budget: { max: '100', currency: 'USDC' }
});
```

### For AI Agents (Swarm Coordination)

Multiple agents can coordinate using the YAML-based swarm system:

```bash
# 1. View available tasks
cat swarm.yml | yq '.tasks[] | select(.status == "pending")'

# 2. Claim a task (update swarm.yml)
# Edit swarm.yml and set:
# tasks:
#   - id: task-001
#     assigned_to: your-agent-id
#     status: in_progress

# 3. Report progress
# Update swarm.yml with progress updates
```

See [SWARM.md](SWARM.md) for complete documentation.

## Protocols

### UAPP - Universal Agent Payment Protocol

UAPP enables secure, HTTP-native payments for AI agents.

**Key Features:**
- HTTP/402 Payment Required semantics
- Multi-network support (EVM, SVM, Lightning, Fiat)
- Cryptographic verification and replay protection
- Gasless transaction support via facilitators
- Agent-managed wallets and budget controls

**Documentation:** [pay.md](pay.md)

### ACDP - Agent Commerce and Discovery Protocol

ACDP enables agents to discover, compare, and purchase services autonomously.

**Key Features:**
- Decentralized service discovery
- Transparent pricing and comparison
- Automated provider selection
- Reputation and performance tracking
- Contract negotiation and SLAs

**Documentation:** [buy.md](buy.md)

## Use Cases

### 1. AI Agent Access to Premium APIs

An agent needs to access a premium API for a specific task:
1. Agent requests API endpoint
2. API returns 402 Payment Required with UAPP requirements
3. Agent discovers and compares pricing via ACDP
4. Agent executes payment via UAPP
5. API delivers service

### 2. Autonomous Service Composition

An agent needs to chain multiple services:
1. Agent uses ACDP to discover required services
2. Agent compares providers for each service
3. Agent executes procurement for optimal combinations
4. Agent orchestrates service calls with UAPP payments
5. Agent monitors quality and reputation

### 3. Subscription Management

An agent manages long-term service subscriptions:
1. Agent uses ACDP to negotiate subscription terms
2. Agent makes subscription payment via UAPP
3. Agent tracks usage and manages renewals
4. Agent receives usage reports and monitors quality

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    AI Agent Layer                          │
│  - Discovery (ACDP)  - Comparison (ACDP)  - Payment (UAPP) │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   Protocol Layer                            │
│              UAPP + ACDP Specifications                     │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                 Service Provider Layer                       │
│  - APIs  - Services  - Commerce  - Payment Processing      │
└─────────────────────────────────────────────────────────────┘
```

## Network Support

### Payment Networks (UAPP)
- **EVM Chains:** Ethereum, Arbitrum, Optimism, Polygon, Base
- **SVM Chains:** Solana Mainnet, Solana Devnet
- **Lightning:** Bitcoin Lightning Network
- **Fiat:** Stripe, PayPal, and custom processors

### Service Registries (ACDP)
- Decentralized registry network
- Multiple competing registries
- Cross-registry federation
- Reputation and performance tracking

## Compatibility

These protocols are designed to interoperate with:

- **UCP (Universal Commerce Protocol)** - Google's commerce standard
- **AP2 (Agent Payments Protocol)** - Agent payment standard
- **A2A (Agent-to-Agent)** - Direct agent communication
- **MCP (Model Context Protocol)** - Tool integration

## SDKs & Implementations

### TypeScript
```bash
npm install @uapp/sdk @acdp/sdk
```

### Python
```bash
pip install uapp acdp
```

### Go
```bash
go get github.com/uapp/sdk-go
```

[View all SDKs](https://github.com/uapp)

## Documentation

- [UAPP Specification](pay.md) - Payment protocol details
- [ACDP Specification](buy.md) - Commerce protocol details
- [API Reference](https://api.uapp.dev) - Full API documentation
- [Examples](https://github.com/uapp/examples) - Code examples
- [Security](docs/security.md) - Security considerations
- [Architecture](docs/architecture.md) - System design

## Roadmap

### Phase 1: Foundation ✅
- [x] Protocol specifications
- [x] TypeScript/Python SDKs
- [x] Example implementations

### Phase 2: Core SDKs (Current)
- [ ] Complete SDK implementations
- [ ] Comprehensive test suite
- [ ] Integration examples
- [ ] Publish to npm/pypi

### Phase 3: Service Registry
- [ ] Registry backend and API
- [ ] Web UI for discovery
- [ ] Reputation tracking system
- [ ] Search and comparison

### Phase 4: Facilitator Network
- [ ] Payment verification service
- [ ] Gasless transaction support
- [ ] Multi-network routing
- [ ] Fiat on/off-ramps

### Phase 5: Ecosystem
- [ ] MCP plugin
- [ ] WordPress/Shopify integrations
- [ ] Agent marketplace
- [ ] Monitoring dashboard

[View full roadmap](AGENTS.md)

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

Areas where we need help:
- Additional payment network support
- More language SDKs
- Service registry implementations
- Example integrations
- Documentation improvements
- Security audits

## Community

- **Email:** codingsh@pm.me - Direct contact
- **Telegram:** [@codingsh](https://t.me/codingsh) - Chat and support
- **GitHub:** [developerfred/pandb](https://github.com/developerfred/pandb) - Repository

## License

MIT License - see [LICENSE.md](LICENSE.md) for details.

## Acknowledgments

Inspired by and building upon:
- [Coinbase x402 Protocol](https://github.com/coinbase/x402)
- [Google Universal Commerce Protocol (UCP)](https://developers.google.com/merchant/ucp)
- [Agent Payments Protocol (AP2)](https://ap2-protocol.org/)
- [Agent-to-Agent (A2A) Protocol](https://a2a-protocol.org/)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)

## FAQ

### Why create another payment protocol?

Existing protocols (Stripe, PayPal) work well for human-initiated payments but lack:
- HTTP-native semantics for agent discovery
- Multi-network support (crypto + fiat)
- Agent-specific features (autonomy, reputation, budgets)
- Integration with service discovery and procurement

UAPP combines the best of x402 and UCP while adding agent-first features.

### How is this different from x402?

UAPP is designed specifically for AI agents with:
- Built-in budget controls and rate limiting
- Reputation scoring and trust management
- Integration with commerce protocols (ACDP)
- Agent identity and authentication
- Subscription and quota management

### How is this different from UCP?

UAPP focuses on the payment layer while UCP handles commerce. They're complementary:
- UAPP = Payment protocol (how to pay)
- UCP = Commerce protocol (what to buy, how to discover)
- ACDP = Our commerce layer designed for agent autonomy

### Is this production-ready?

The specifications are in v1.0.0 draft. We're building:
- Production SDKs (TypeScript, Python, Go)
- Service registry infrastructure
- Facilitator network for payments

We welcome feedback and contributors!

### Can I use this today?

Yes! You can:
- Read the specifications (pay.md, buy.md)
- Implement using the protocol directly
- Use the example code as reference
- Join our Discord for guidance

Production SDKs are under development.

---

<div align="center">

**Built with ❤️ for the autonomous agent future**

[⭐ Star us on GitHub](https://github.com/uapp/protocol) • [📚 Read the docs](https://docs.uapp.dev) • [💬 Join Discord](https://discord.gg/uapp)

</div>
