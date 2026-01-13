import { NextFunction, NextRequest, NextResponse } from 'next/server';
import type { PaymentRequirements } from '../uapp';

export interface NextUAPPMiddlewareOptions {
  [endpoint: string]: {
    amount: string;
    currency: string;
    description?: string;
  };
}

export class NextUAPPMiddleware {
  private config: NextUAPPMiddlewareOptions;

  constructor(config: NextUAPPMiddlewareOptions) {
    this.config = config;
  }

  middleware(req: NextRequest, res: NextResponse, next: NextFunction) {
    const path = req.nextUrl.pathname;

    if (!this.config[path]) {
      return next();
    }

    const requirements = this.config[path];
    const existingPaymentProof = req.headers.get('x-payment-proof');

    if (existingPaymentProof) {
      this.validatePaymentProof(existingPaymentProof, requirements);
      return next();
    }

    res.status(402);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('X-Payment-Required', this.base64Encode(requirements));
    return res.json({
      error: 'payment_required',
      message: 'This endpoint requires payment',
      payment_requirements: requirements,
    });
  }

  private validatePaymentProof(proof: string | undefined, requirements: PaymentRequirements) {
    if (!proof) return;

    try {
      const paymentProof = JSON.parse(this.base64Decode(proof));
      const payload = paymentProof.payload;

      if (Date.parse(payload.timestamp) > Date.parse(requirements.expiration)) {
        console.error('Payment expired');
        return;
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

export function createUAPPMiddleware(config: NextUAPPMiddlewareOptions) {
  return new NextUAPPMiddleware(config);
}
