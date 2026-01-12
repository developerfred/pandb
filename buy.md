# Agent Commerce and Discovery Protocol (ACDP)

**Version:** 1.0.0
**Status:** Draft
**Last Updated:** 2026-01-12

## Abstract

The Agent Commerce and Discovery Protocol (ACDP) is an open, HTTP-native protocol that enables AI agents to discover, evaluate, and purchase services autonomously. Built as a complement to the Universal Agent Payment Protocol (UAPP), ACDP provides standardized mechanisms for service discovery, capability negotiation, price comparison, and automated procurement, creating a complete commerce ecosystem for AI agents.

## Table of Contents

- [Overview](#overview)
- [Key Principles](#key-principles)
- [Architecture](#architecture)
- [Protocol Specification](#protocol-specification)
- [Service Discovery](#service-discovery)
- [Capability Negotiation](#capability-negotiation)
- [Price Comparison](#price-comparison)
- [Automated Procurement](#automated-procurement)
- [Trust and Reputation](#trust-and-reputation)
- [Reference Implementations](#reference-implementations)

## Overview

ACDP enables AI agents to:

- **Discover** available services across multiple registries
- **Compare** pricing, quality, and features across providers
- **Negotiate** service terms and SLAs automatically
- **Purchase** services using UAPP for payment
- **Monitor** service performance and quality
- **Resolve** disputes and manage contracts

The protocol creates an open marketplace where agents can:
- Find services based on capabilities and requirements
- Evaluate providers based on reputation and performance metrics
- Automatically select optimal providers based on cost-benefit analysis
- Manage service subscriptions and usage quotas
- Track service delivery and quality

## Key Principles

### 1. Open Discovery
- Decentralized service registries
- No gatekeepers or central authorities
- Anyone can list services
- Standardized service metadata

### 2. Transparent Pricing
- Clear, machine-readable pricing models
- No hidden fees or surprise charges
- Price history and trends
- Dynamic pricing support

### 3. Autonomous Decision Making
- Agents evaluate providers independently
- Algorithmic provider selection
- Configurable decision criteria
- No human intervention required

### 4. Trust and Accountability
- Reputation scores based on objective metrics
- Transparent performance tracking
- Auditable transaction history
- Dispute resolution mechanisms

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Agent Commerce Layer                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   Discovery  │  │   Comparison │  │  Procurement │           │
│  │   Service    │  │   Service    │  │   Service    │           │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘           │
│         │                 │                 │                     │
│         └─────────────────┴─────────────────┘                     │
│                           │                                       │
└───────────────────────────┼───────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                       Agent Payment Layer                        │
│                      (UAPP Protocol)                             │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Service Provider Layer                        │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Provider A  │  │  Provider B  │  │  Provider C  │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
└─────────────────────────────────────────────────────────────────┘
```

### Components

#### Agent Commerce Client
Software running on the agent that:
- Discovers available services
- Compares providers and pricing
- Executes procurement decisions
- Monitors service quality
- Manages contracts and subscriptions

#### Service Registry
Decentralized index of available services:
- Service metadata and capabilities
- Provider information
- Pricing and availability
- Reputation metrics

#### Service Provider
Entity offering services:
- Publishes service listings
- Accepts procurement requests
- Delivers services via API
- Maintains quality and uptime

#### Reputation System
Tracks provider performance:
- Success rates
- Response times
- Quality metrics
- Dispute outcomes

## Protocol Specification

### 1. Service Listing

Providers publish service listings to registries:

```http
POST /services HTTP/1.1
Host: registry.example.com
Content-Type: application/json
Authorization: Bearer <provider_token>

{
  "service_id": "svc_llm_chatgpt_01",
  "name": "LLM ChatGPT API",
  "description": "Access to OpenAI GPT-4 model for text generation",
  "category": "llm",
  "capabilities": [
    "text_generation",
    "code_completion",
    "translation",
    "summarization"
  ],
  "pricing": {
    "model": "per_request",
    "rates": [
      {
        "currency": "USD",
        "amount": "0.002",
        "unit": "1K_tokens"
      },
      {
        "currency": "ETH",
        "amount": "0.000001",
        "unit": "1K_tokens"
      }
    ],
    "discounts": [
      {
        "type": "volume",
        "threshold": "1M_tokens",
        "discount_percent": 10
      }
    ]
  },
  "endpoint": "https://api.openai.com/v1/chat/completions",
  "authentication": {
    "type": "api_key",
    "documentation": "https://platform.openai.com/docs/api-reference"
  },
  "sla": {
    "uptime_target": 99.9,
    "response_time_p99": "2s",
    "support": "24/7"
  },
  "tags": ["openai", "gpt-4", "text-generation"],
  "version": "1.0.0",
  "metadata": {
    "max_tokens": 8192,
    "context_window": 128000,
    "rate_limits": "3500 TPM"
  }
}
```

### ServiceListing Object

```typescript
interface ServiceListing {
  service_id: string;
  name: string;
  description: string;
  category: string;
  capabilities: string[];
  pricing: PricingModel;
  endpoint: string;
  authentication: Authentication;
  sla?: ServiceLevelAgreement;
  tags: string[];
  version: string;
  metadata?: Record<string, any>;
  provider_id: string;
  provider_name: string;
  provider_url?: string;
  updated_at: string;
}

interface PricingModel {
  model: "per_request" | "subscription" | "usage_based";
  rates: Rate[];
  discounts?: Discount[];
  trial?: {
    duration: string;
    free_usage: number;
  };
}

interface Rate {
  currency: string;
  amount: string;
  unit: string;
}

interface Discount {
  type: "volume" | "duration" | "commitment";
  threshold?: string;
  discount_percent: number;
}

interface Authentication {
  type: "api_key" | "oauth2" | "jwt" | "custom";
  documentation?: string;
}

interface ServiceLevelAgreement {
  uptime_target: number;
  response_time_p99: string;
  support: string;
  compensation?: {
    type: "credit" | "refund";
    amount: number;
  };
}
```

### 2. Service Discovery

Agents discover services by querying registries:

```http
GET /services?category=llm&capabilities=text_generation,code_completion HTTP/1.1
Host: registry.example.com
Accept: application/json
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "services": [
    {
      "service_id": "svc_llm_chatgpt_01",
      "name": "LLM ChatGPT API",
      "provider": "OpenAI",
      "pricing": {
        "lowest_rate": {
          "currency": "USD",
          "amount": "0.002",
          "unit": "1K_tokens"
        }
      },
      "reputation": {
        "score": 4.8,
        "total_transactions": 1250000,
        "uptime_percentage": 99.95
      },
      "capabilities": ["text_generation", "code_completion", "translation"]
    },
    {
      "service_id": "svc_llm_claude_01",
      "name": "Claude API",
      "provider": "Anthropic",
      "pricing": {
        "lowest_rate": {
          "currency": "USD",
          "amount": "0.003",
          "unit": "1K_tokens"
        }
      },
      "reputation": {
        "score": 4.9,
        "total_transactions": 890000,
        "uptime_percentage": 99.98
      },
      "capabilities": ["text_generation", "code_completion", "analysis"]
    }
  ],
  "total": 2,
  "page": 1,
  "per_page": 20
}
```

### Discovery Query Parameters

```
GET /services
  ?category=<category>              // Filter by category
  &capability=<cap1,cap2>           // Filter by capabilities
  &pricing_min=<amount>            // Minimum price filter
  &pricing_max=<amount>            // Maximum price filter
  &currency=<currency>             // Currency for pricing
  &min_reputation=<score>         // Minimum reputation score
  &sort=<field>                   // Sort field (price, reputation, popularity)
  &order=<asc|desc>               // Sort order
  &page=<number>                  // Page number
  &per_page=<number>              // Results per page
```

### 3. Capability Negotiation

Agents can request custom capabilities or negotiate terms:

```http
POST /services/svc_llm_chatgpt_01/negotiate HTTP/1.1
Host: registry.example.com
Content-Type: application/json
Authorization: Bearer <agent_token>

{
  "agent_id": "agent_abc123",
  "requested_capabilities": [
    "text_generation",
    "code_completion",
    "custom_fine_tuning"
  ],
  "requirements": {
    "max_response_time": "1s",
    "min_uptime": 99.95,
    "support_level": "priority"
  },
  "budget": {
    "max_per_request": "0.005",
    "currency": "USD",
    "monthly_budget": "1000"
  },
  "commitment": {
    "type": "volume",
    "amount": "10M_tokens",
    "duration": "1_month"
  }
}
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "negotiation_id": "neg_xyz789",
  "status": "offered",
  "offered_terms": {
    "custom_capabilities": ["text_generation", "code_completion", "custom_fine_tuning"],
    "pricing": {
      "currency": "USD",
      "base_rate": "0.0025",
      "unit": "1K_tokens",
      "volume_discount": 15,
      "final_rate": "0.002125"
    },
    "sla": {
      "response_time_p99": "1s",
      "uptime_target": 99.95,
      "support": "priority"
    },
    "valid_until": "2026-01-13T12:00:00Z"
  },
  "contract_url": "https://contracts.example.com/contracts/neg_xyz789"
}
```

### 4. Price Comparison

Agents compare pricing across providers:

```http
POST /compare HTTP/1.1
Host: registry.example.com
Content-Type: application/json

{
  "services": [
    "svc_llm_chatgpt_01",
    "svc_llm_claude_01",
    "svc_llm_llama_01"
  ],
  "criteria": {
    "currency": "USD",
    "usage": {
      "unit": "1M_tokens",
      "amount": 1
    },
    "weights": {
      "price": 0.4,
      "quality": 0.3,
      "reliability": 0.2,
      "support": 0.1
    }
  }
}
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "comparison": [
    {
      "service_id": "svc_llm_chatgpt_01",
      "name": "LLM ChatGPT API",
      "total_cost": "2000.00",
      "currency": "USD",
      "quality_score": 0.92,
      "reliability_score": 0.95,
      "support_score": 0.88,
      "overall_score": 0.91,
      "rank": 2,
      "breakdown": {
        "price_score": 0.85,
        "quality_score": 0.92,
        "reliability_score": 0.95,
        "support_score": 0.88
      }
    },
    {
      "service_id": "svc_llm_claude_01",
      "name": "Claude API",
      "total_cost": "3000.00",
      "currency": "USD",
      "quality_score": 0.96,
      "reliability_score": 0.98,
      "support_score": 0.92,
      "overall_score": 0.94,
      "rank": 1,
      "breakdown": {
        "price_score": 0.70,
        "quality_score": 0.96,
        "reliability_score": 0.98,
        "support_score": 0.92
      }
    }
  ],
  "recommendation": "svc_llm_claude_01",
  "recommendation_reason": "Highest overall score with excellent quality and reliability"
}
```

### 5. Automated Procurement

Agents execute procurement decisions:

```http
POST /procure HTTP/1.1
Host: registry.example.com
Content-Type: application/json
Authorization: Bearer <agent_token>

{
  "procurement_id": "pro_def456",
  "service_id": "svc_llm_claude_01",
  "agent_id": "agent_abc123",
  "contract_terms": {
    "type": "subscription",
    "tier": "enterprise",
    "commitment": {
      "duration": "30_days",
      "min_usage": "10M_tokens"
    },
    "pricing": {
      "currency": "USD",
      "amount": "1000.00"
    }
  },
  "payment_method": {
    "protocol": "UAPP",
    "network": "evm",
    "currency": "USDC"
  }
}
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "procurement_id": "pro_def456",
  "status": "payment_required",
  "payment_requirements": {
    "id": "pay_req_ghi789",
    "amount": "1000.00",
    "currency": "USDC",
    "network": "evm",
    "chain_id": 1,
    "token_address": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    "recipient": "0x..."
  },
  "next_steps": [
    {
      "step": "payment",
      "description": "Complete payment using UAPP protocol",
      "endpoint": "https://payment.example.com/pay/pay_req_ghi789"
    },
    {
      "step": "activation",
      "description": "Wait for payment confirmation and service activation",
      "wait_time": "2_minutes"
    }
  ]
}
```

After payment completion:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "procurement_id": "pro_def456",
  "status": "active",
  "subscription": {
    "subscription_id": "sub_jkl012",
    "service_id": "svc_llm_claude_01",
    "valid_from": "2026-01-12T12:00:00Z",
    "valid_until": "2026-02-12T12:00:00Z",
    "quota": {
      "total": "10M_tokens",
      "used": "0",
      "remaining": "10M_tokens"
    },
    "api_key": "sk-ant-...",
    "api_endpoint": "https://api.anthropic.com/v1/messages"
  },
  "payment_confirmation": {
    "tx_hash": "0x...",
    "amount": "1000.00",
    "currency": "USDC",
    "timestamp": "2026-01-12T11:55:30Z"
  }
}
```

## Trust and Reputation

### Reputation Score Calculation

```typescript
interface ReputationMetrics {
  score: number;              // 0.0 to 5.0
  total_transactions: number;
  success_rate: number;       // 0.0 to 1.0
  avg_response_time: string;
  uptime_percentage: number;
  dispute_rate: number;      // 0.0 to 1.0
  customer_satisfaction: number;
}

function calculateReputationScore(metrics: Partial<ReputationMetrics>): number {
  const weights = {
    success_rate: 0.3,
    uptime: 0.25,
    response_time: 0.2,
    satisfaction: 0.15,
    dispute_rate: 0.1
  };

  const score =
    (metrics.success_rate || 0.95) * weights.success_rate * 5 +
    (metrics.uptime_percentage || 99) / 100 * weights.uptime * 5 +
    normalizeResponseTime(metrics.avg_response_time) * weights.response_time * 5 +
    (metrics.customer_satisfaction || 4.5) / 5 * weights.satisfaction * 5 +
    (1 - (metrics.dispute_rate || 0.01)) * weights.dispute_rate * 5;

  return Math.min(5.0, Math.max(0.0, score));
}
```

### Performance Tracking

```http
GET /services/svc_llm_claude_01/performance HTTP/1.1
Host: registry.example.com
Accept: application/json

Response:
{
  "service_id": "svc_llm_claude_01",
  "performance": {
    "last_24h": {
      "requests": 150000,
      "successes": 149850,
      "failures": 150,
      "avg_response_time": "850ms",
      "p99_response_time": "1.2s",
      "uptime": 99.90
    },
    "last_30d": {
      "requests": 4500000,
      "successes": 4485000,
      "failures": 15000,
      "avg_response_time": "820ms",
      "p99_response_time": "1.1s",
      "uptime": 99.95
    },
    "trends": {
      "response_time": "improving",
      "success_rate": "stable",
      "uptime": "stable"
    }
  }
}
```

## Reference Implementations

### TypeScript SDK

```typescript
import { ACDPClient } from '@acdp/sdk';

const client = new ACDPClient({
  agentId: 'agent_abc123',
  registryUrl: 'https://registry.example.com'
});

// Discover services
const services = await client.discover({
  category: 'llm',
  capabilities: ['text_generation', 'code_completion']
});

// Compare providers
const comparison = await client.compare(
  services.map(s => s.service_id),
  {
    currency: 'USD',
    usage: { unit: '1M_tokens', amount: 1 },
    weights: { price: 0.4, quality: 0.3, reliability: 0.2, support: 0.1 }
  }
);

// Procure best option
const procurement = await client.procure({
  serviceId: comparison.recommendation,
  contractTerms: { type: 'subscription', tier: 'enterprise' }
});
```

### Python SDK

```python
from acdp import ACDPClient

client = ACDPClient(
    agent_id="agent_abc123",
    registry_url="https://registry.example.com"
)

# Discover services
services = await client.discover(
    category="llm",
    capabilities=["text_generation", "code_completion"]
)

# Compare providers
comparison = await client.compare(
    [s.service_id for s in services],
    {
        "currency": "USD",
        "usage": {"unit": "1M_tokens", "amount": 1},
        "weights": {"price": 0.4, "quality": 0.3, "reliability": 0.2, "support": 0.1}
    }
)

# Procure best option
procurement = await client.procure(
    service_id=comparison.recommendation,
    contract_terms={"type": "subscription", "tier": "enterprise"}
)
```

## Integration with UAPP

ACDP uses UAPP for all payment operations:

1. **Procurement Flow:**
   - ACDP negotiates contract terms
   - Returns payment requirements
   - Agent uses UAPP to complete payment
   - ACDP activates subscription upon confirmation

2. **Usage Billing:**
   - Service tracks usage
   - ACDP calculates charges
   - UAPP handles payment settlement
   - Agent receives usage reports

3. **Dispute Resolution:**
   - ACDP tracks dispute history
   - UAPP provides payment evidence
   - Automated refund when applicable
   - Reputation scores updated

## Future Extensions

### 1. Service Composition
- Combine multiple services into workflows
- Chain services together
- Share context between services

### 2. Dynamic Pricing
- Real-time price adjustment based on demand
- Auction-based service allocation
- Spot pricing for excess capacity

### 3. Service Marketplaces
- Multiple competing registries
- Cross-registry federation
- Marketplace-specific promotions

### 4. Advanced SLAs
- Multi-tier SLA options
- Customizable SLA parameters
- SLA violation compensation automation

## License

This specification is licensed under the MIT License.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## Acknowledgments

Inspired by:
- Google Universal Commerce Protocol (UCP)
- Universal Agent Payment Protocol (UAPP)
- Agent Payments Protocol (AP2)
- Various API marketplaces and registries
