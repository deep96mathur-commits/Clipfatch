import { PlatformAdapter } from './PlatformAdapter.js';
import { FacebookAdapter } from './FacebookAdapter.js';
import { InstagramAdapter } from './InstagramAdapter.js';
import { TwitterAdapter } from './TwitterAdapter.js';
import { YouTubeAdapter } from './YouTubeAdapter.js';
import { UniversalAdapter } from './UniversalAdapter.js';
import { PlatformType } from '../../types/index.js';

export class AdapterRegistry {
  private adapters: PlatformAdapter[] = [];
  private fallbackAdapter: PlatformAdapter = new UniversalAdapter();

  constructor() {
    this.adapters.push(new FacebookAdapter());
    this.adapters.push(new InstagramAdapter());
    this.adapters.push(new TwitterAdapter());
    this.adapters.push(new YouTubeAdapter());
  }

  getAdapter(parsedUrl: URL): PlatformAdapter {
    for (const adapter of this.adapters) {
      if (adapter.supportsUrl(parsedUrl)) {
        return adapter;
      }
    }
    return this.fallbackAdapter;
  }

  getAdapterByPlatform(platform: PlatformType): PlatformAdapter {
    return this.adapters.find((a) => a.platform === platform) || this.fallbackAdapter;
  }
}

export const adapterRegistry = new AdapterRegistry();
