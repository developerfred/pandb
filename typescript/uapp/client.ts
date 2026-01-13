import type {
  PaymentPayload,
  PaymentProof,
  WalletConfig,
  Network,
  Nonce,
} from '../common/types';

export class UAPPClient {
  private agentId: string;
  private wallet: any;

  constructor(config: WalletConfig & { agentId: string }) {
    this.agentId = config.agentId;
    this.wallet = {
      address: '0x...',
      signMessage: async (message: string) => '0x...',
    };
  }

  async request<T>(
    method: string,
    url: string,
    options?: any
  ): Promise<T> {
    const response = await fetch(url, {
      ...options,
      method,
      headers: {
        ...options?.headers,
        'Content-Type': 'application/json',
      },
    });

    if (response.status === 402) {
      const paymentRequired = await response.json();

      if ((paymentRequired as any).payment_requirements) {
        const paymentProof = await this.createPaymentProof(
          (paymentRequired as any).payment_requirements
        );

        return this.requestWithPayment(method, url, options, paymentProof);
      }
    }

    return response.json();
  }

  async requestWithPayment<T>(
    method: string,
    url: string,
    options?: any,
    paymentProof: PaymentProof
  ): Promise<T> {
    const headers = {
      ...options?.headers,
      'Content-Type': 'application/json',
      'X-Payment-Proof': this.base64Encode(JSON.stringify(paymentProof)),
    };

    const res = await fetch(url, {
      ...options,
      method,
      headers,
    });
    return res.json();
  }

  private async createPaymentProof(requirements: any): Promise<PaymentProof> {
    const network = this.selectNetwork(requirements.accepted_networks);
    const payload = await this.createPayload(requirements.id, network);

    return {
      payload,
      attestation: {
        type: 'onchain',
      },
    };
  }

  private async createPayload(
    requirementId: string,
    network: Network
  ): Promise<PaymentPayload> {
    return {
      version: '1.0.0',
      requirement_id: requirementId,
      agent_id: this.agentId,
      timestamp: new Date().toISOString(),
      nonce: this.generateNonce(),
      network,
      scheme: 'exact',
      amount: '0.001',
      signature: '',
    };
  }

  private generateNonce(): Nonce {
    return `${this.agentId}-${Date.now()}-${Math.random().toString(36)}`;
  }

  private selectNetwork(networks: Network[]): Network {
    return networks[0];
  }

  private base64Encode(str: string): string {
    return Buffer.from(str).toString('base64');
  }
}
