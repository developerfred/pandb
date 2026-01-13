import { NetworkAdapter, EVMAdapter, SVMAdapter, LightningAdapter } from './index';

export class NetworkAdapterFactory {
  static create(networkType: string, config: any): NetworkAdapter {
    switch (networkType) {
      case 'evm':
        return new EVMAdapter(config);
      case 'svm':
        return new SVMAdapter(config);
      case 'lightning':
        return new LightningAdapter(config);
      default:
        throw new Error(`Unsupported network type: ${networkType}`);
    }
  }
}
