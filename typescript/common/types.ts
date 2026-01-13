export const PROTOCOL_VERSION = '1.0.0' as const;

export type NetworkType = 'evm' | 'svm' | 'lightning' | 'fiat';
export type PaymentScheme = 'exact' | 'upto' | 'subscription' | 'custom';
export type Currency = string;
export type ChainId = number;
export type Address = string;
export type TransactionHash = string;
export type Nonce = string;
export type Timestamp = string;
export type Signature = string;
export type AgentId = string;
export type ServiceId = string;

export interface Network {
  network: NetworkType;
  chain_id?: ChainId;
  token_address?: Address;
  cluster?: string;
  payment_method?: string;
  network_params?: Record<string, unknown>;
}

export interface Rate {
  currency: Currency;
  amount: string;
  unit: string;
}

export interface Discount {
  type: 'volume' | 'duration' | 'commitment';
  threshold?: string;
  discount_percent: number;
}

export interface PaymentRequirements {
  id: string;
  amount: string;
  currency: Currency;
  description?: string;
  accepted_networks: Network[];
  accepted_schemes: PaymentScheme[];
  expiration: Timestamp;
  metadata?: Record<string, unknown>;
}

export interface PaymentPayload {
  version: string;
  requirement_id: string;
  agent_id: AgentId;
  timestamp: Timestamp;
  nonce: Nonce;
  network: Network;
  scheme: PaymentScheme;
  amount: string;
  signature: Signature;
  metadata?: Record<string, unknown>;
}

export interface PaymentAttestation {
  type: 'onchain' | 'offchain';
  tx_hash?: TransactionHash;
  facilitator_signature?: Signature;
}

export interface PaymentProof {
  payload: PaymentPayload;
  attestation: PaymentAttestation;
}

export interface VerificationResponse {
  valid: boolean;
  confidence?: number;
  onchain_tx_hash?: TransactionHash;
  settlement_time?: Timestamp;
  error?: string;
}

export interface SettlementResponse {
  settled: boolean;
  tx_hash?: TransactionHash;
  block_number?: number;
  timestamp: Timestamp;
  error?: string;
}

export interface SLA {
  uptime_target: number;
  response_time_p99: string;
  support: string;
  compensation?: {
    type: 'credit' | 'refund';
    amount: number;
  };
}

export interface ServiceListing {
  service_id: ServiceId;
  name: string;
  description: string;
  category: string;
  capabilities: string[];
  pricing: any;
  endpoint: string;
  authentication: any;
  sla?: SLA;
  tags: string[];
  version: string;
  metadata?: Record<string, unknown>;
  provider_id: string;
  provider_name: string;
  provider_url?: string;
  updated_at: Timestamp;
}

export interface PricingModel {
  model: 'per_request' | 'subscription' | 'usage_based';
  rates: Rate[];
  discounts?: Discount[];
  trial?: {
    duration: string;
    free_usage: number;
  };
}

export interface Authentication {
  type: 'api_key' | 'oauth2' | 'jwt' | 'custom';
  documentation?: string;
}

export interface WalletConfig {
  privateKey: string;
  type: NetworkType;
  chainId?: ChainId;
  budget?: any;
}

export interface BudgetConfig {
  max_per_day?: string;
  max_per_transaction?: string;
  currency: Currency;
  rate_limit?: number;
}

export interface PaymentOptions {
  network: NetworkType;
  scheme: PaymentScheme;
  facilitatorUrl?: string;
  timeout?: number;
}

export interface UAPPHeaders {
  'X-Payment-Proof': string;
  'X-Payment-Required'?: string;
  'X-Payment-Settlement'?: string;
}

export interface EVMNetworkConfig {
  chainId: ChainId;
  rpcUrl?: string;
  tokenAddress: Address;
  gasPrice?: string;
  gasLimit?: number;
}

export interface SVMNetworkConfig {
  cluster: string;
  rpcUrl?: string;
  tokenMint: Address;
  feePayer?: Address;
}

export interface LightningNetworkConfig {
  invoice: string;
  nodeUrl?: string;
  maxFeeMsat?: number;
}
