import type { PaymentRequirements, PaymentProof, PaymentPayload } from './uapp';

export interface UAPPMiddlewareOptions {
  [endpoint: string]: {
    amount: string;
    currency: string;
    description?: string;
  };
}

export class UAPPMiddleware {
  private config: UAPPMiddlewareOptions;

  constructor(config: UAPPMiddlewareOptions) {
    this.config = config;
  }

  middleware(req: any, res: any, next: any) {
    const path = req.path;

    if (!this.config[path]) {
      return next();
    }

    const requirements = this.config[path];

    const existingPaymentProof = req.headers['x-payment-proof'];

    if (existingPaymentProof) {
      this.validatePaymentProof(existingPaymentProof, requirements);
      return next();
    }

    res.status(402);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('X-Payment-Required', this.base64Encode(requirements));
    res.json({
      error: 'payment_required',
      message: 'This endpoint requires payment',
      payment_requirements: requirements,
    });
  }

  private validatePaymentProof(proof: string, requirements: PaymentRequirements) {
    try {
      const paymentProof: PaymentProof = JSON.parse(this.base64Decode(proof));

      if (paymentProof.payload.network.network !== 'evm') {
        throw new Error('Only EVM network supported');
      }

      if (paymentProof.payload.amount !== requirements.amount) {
        throw new Error('Payment amount mismatch');
      }

      if (Date.parse(paymentProof.payload.timestamp) > Date.parse(requirements.expiration)) {
        throw new Error('Payment expired');
      }
    } catch (error: any) {
      console.error('Payment proof validation failed:', error);
    }
  }

  private base64Encode(str: string): string {
    return Buffer.from(str).toString('base64');
  }

  private base64Decode(str: string): string {
    return Buffer.from(str, 'base64').toString('utf-8');
  }
}

export function uappMiddleware(config: UAPPMiddlewareOptions) {
  return new UAPPMiddleware(config);
}
