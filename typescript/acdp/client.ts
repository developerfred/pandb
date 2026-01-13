import type {
  ServiceListing,
  ServiceId,
  PricingModel,
  ServiceComparison,
  ProcurementResponse,
  AgentId,
} from '../common/types';

export interface DiscoveryConfig {
  registryUrl: string;
  agentId: string;
  timeout?: number;
}

export interface CompareOptions {
  services: ServiceId[];
  criteria?: {
    currency: string;
    usage: {
      unit: string;
      amount: number;
    };
    weights?: {
      price: number;
      quality: number;
      reliability: number;
      support: number;
    };
  };
}

export class ACDPClient {
  private agentId: string;
  private registryUrl: string;
  private timeout: number;

  constructor(config: DiscoveryConfig) {
    this.agentId = config.agentId;
    this.registryUrl = config.registryUrl;
    this.timeout = config.timeout || 10000;
  }

  async discover(query: {
    category?: string;
    capabilities?: string[];
    pricing_min?: number;
    pricing_max?: number;
    min_reputation?: number;
  }): Promise<ServiceListing[]> {
    const url = new URL(this.registryUrl + '/services');
    url.searchParams.appendAll(query);

    const response = await this.fetchWithTimeout(url.toString());
    return response;
  }

  async compare(options: CompareOptions): Promise<ServiceComparison[]> {
    const services = await Promise.all(
      options.services.map((id) => this.getService(id))
    );

    return services.map((service) => {
      const totalCost = this.calculateTotalCost(service, options.criteria);
      const scores = this.calculateScores(service, options.criteria);

      return {
        service_id: service.service_id,
        total_cost: totalCost,
        quality_score: scores.quality,
        reliability_score: scores.reliability,
        support_score: scores.support,
        overall_score: scores.overall,
        rank: 0,
      };
    }).sort((a, b) => b.overall_score - a.overall_score);
  }

  async procure(serviceId: ServiceId, contractTerms: any): Promise<ProcurementResponse> {
    const url = new URL(this.registryUrl + '/procure');
    const response = await this.fetchWithTimeout(url.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agent_id: this.agentId,
        service_id: serviceId,
        contract_terms,
      }),
    });

    return response;
  }

  async negotiate(serviceId: ServiceId, requirements: any): Promise<any> {
    const url = new URL(this.registryUrl + '/services/' + serviceId + '/negotiate');
    const response = await this.fetchWithTimeout(url.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agent_id: this.agentId,
        requirements,
      }),
    });

    return response;
  }

  private async getService(id: ServiceId): Promise<ServiceListing> {
    const url = new URL(this.registryUrl + '/services/' + id);
    const response = await this.fetchWithTimeout(url.toString());
    return response;
  }

  private calculateTotalCost(
    service: ServiceListing,
    criteria?: any
  ): number {
    const rate = service.pricing.rates.find(
      (r: any) => r.currency === (criteria?.currency || 'USD')
    );
    return parseFloat(rate?.amount || '0');
  }

  private calculateScores(
    service: ServiceListing,
    criteria?: any
  ): {
    quality: number;
    reliability: number;
    support: number;
    overall: number;
  } {
    const weights = criteria?.weights || { price: 0.4, quality: 0.3, reliability: 0.2, support: 0.1 };

    const priceScore = 1 - (this.calculateTotalCost(service) / 100);
    const qualityScore = 0.9;
    const reliabilityScore = 0.95;
    const supportScore = 0.88;

    const overall =
      priceScore * weights.price +
      qualityScore * weights.quality +
      reliabilityScore * weights.reliability +
      supportScore * weights.support;

    return {
      quality: qualityScore,
      reliability: reliabilityScore,
      support: supportScore,
      overall,
    };
  }

  private async fetchWithTimeout(url: string, options?: any): Promise<any> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response.json();
    } catch (error: any) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }
}
