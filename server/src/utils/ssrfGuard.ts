import dns from 'dns/promises';
import { PlatformType } from '../types/index.js';

// Mapping of recognized domain hostnames to platforms
const SUPPORTED_HOSTNAMES: Record<string, PlatformType> = {
  // Facebook
  'facebook.com': 'facebook',
  'www.facebook.com': 'facebook',
  'm.facebook.com': 'facebook',
  'web.facebook.com': 'facebook',
  'fb.watch': 'facebook',
  'fb.gg': 'facebook',

  // Instagram
  'instagram.com': 'instagram',
  'www.instagram.com': 'instagram',
  'm.instagram.com': 'instagram',
  'instagr.am': 'instagram',

  // YouTube
  'youtube.com': 'youtube',
  'www.youtube.com': 'youtube',
  'm.youtube.com': 'youtube',
  'youtu.be': 'youtube',

  // TikTok
  'tiktok.com': 'tiktok',
  'www.tiktok.com': 'tiktok',
  'm.tiktok.com': 'tiktok',
  'vm.tiktok.com': 'tiktok',
  'vt.tiktok.com': 'tiktok',

  // Twitter / X
  'twitter.com': 'twitter',
  'www.twitter.com': 'twitter',
  'x.com': 'twitter',
  'www.x.com': 'twitter',

  // Reddit
  'reddit.com': 'reddit',
  'www.reddit.com': 'reddit',
  'v.redd.it': 'reddit',

  // Vimeo
  'vimeo.com': 'vimeo',
  'www.vimeo.com': 'vimeo',
  'player.vimeo.com': 'vimeo',
};

// Allowed media CDN host suffixes for download verification
const ALLOWED_MEDIA_HOSTS = [
  // Facebook CDN
  'fbcdn.net',
  'facebook.com',
  'akamaihd.net',
  // Instagram CDN
  'cdninstagram.com',
  'instagram.com',
  // Twitter / X CDN
  'twimg.com',
  'twitter.com',
  'x.com',
];

/**
 * Checks if an IPv4 or IPv6 address belongs to private, loopback, link-local,
 * or cloud metadata IP ranges (e.g., AWS/GCP 169.254.169.254).
 */
export function isPrivateOrReservedIp(ip: string): boolean {
  const cleanIp = ip.replace(/^::ffff:/, ''); // IPv4-mapped IPv6

  // IPv4 checks
  const ipv4Parts = cleanIp.split('.').map((p) => parseInt(p, 10));
  if (ipv4Parts.length === 4 && ipv4Parts.every((p) => !isNaN(p) && p >= 0 && p <= 255)) {
    const [a, b] = ipv4Parts;

    // 0.0.0.0/8 (Current network)
    if (a === 0) return true;
    // 10.0.0.0/8 (Private)
    if (a === 10) return true;
    // 127.0.0.0/8 (Loopback)
    if (a === 127) return true;
    // 169.254.0.0/16 (Link-local & cloud metadata)
    if (a === 169 && b === 254) return true;
    // 172.16.0.0/12 (Private)
    if (a === 172 && b >= 16 && b <= 31) return true;
    // 192.168.0.0/16 (Private)
    if (a === 192 && b === 168) return true;
    // 100.64.0.0/10 (Carrier-grade NAT)
    if (a === 100 && b >= 64 && b <= 127) return true;
    // 224.0.0.0/4 (Multicast) & 240.0.0.0/4 (Reserved)
    if (a >= 224) return true;

    return false;
  }

  // IPv6 checks
  const lowerIp = cleanIp.toLowerCase();
  if (
    lowerIp === '::1' ||
    lowerIp === '::' ||
    lowerIp.startsWith('fc') ||
    lowerIp.startsWith('fd') || // Unique local
    lowerIp.startsWith('fe80') // Link-local
  ) {
    return true;
  }

  return false;
}

/**
 * Validates whether a user-submitted URL is safe and classifies its platform.
 * Defends strictly against SSRF, internal services, and credentials in URLs.
 */
export async function validateAndClassifyUrl(
  rawUrl: string
): Promise<{ safe: boolean; platform: PlatformType; parsedUrl: URL; error?: string }> {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { safe: false, platform: 'unknown', parsedUrl: new URL('http://invalid'), error: 'URL is required' };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { safe: false, platform: 'unknown', parsedUrl: new URL('http://invalid'), error: 'Invalid URL format. Please paste a valid web link.' };
  }

  // Only allow http and https protocols
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      safe: false,
      platform: 'unknown',
      parsedUrl: parsed,
      error: 'Only HTTP and HTTPS protocols are allowed',
    };
  }

  // Block embedded credentials (e.g. https://user:pass@evil.com)
  if (parsed.username || parsed.password) {
    return {
      safe: false,
      platform: 'unknown',
      parsedUrl: parsed,
      error: 'URLs containing embedded credentials are not permitted',
    };
  }

  const hostname = parsed.hostname.toLowerCase();

  // Explicitly block localhost, loopback, and private hostnames
  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0'
  ) {
    return {
      safe: false,
      platform: 'unknown',
      parsedUrl: parsed,
      error: 'Access to internal or local hostnames is strictly prohibited',
    };
  }

  // Identify supported platforms: Facebook, Instagram, and Twitter (X)
  const isFbDomain =
    hostname === 'facebook.com' ||
    hostname.endsWith('.facebook.com') ||
    hostname === 'fb.watch' ||
    hostname.endsWith('.fb.watch') ||
    hostname === 'fb.gg' ||
    hostname.endsWith('.fb.gg');

  const isIgDomain =
    hostname === 'instagram.com' ||
    hostname.endsWith('.instagram.com') ||
    hostname === 'instagr.am' ||
    hostname.endsWith('.instagr.am');

  const isTwitterDomain =
    hostname === 'twitter.com' ||
    hostname.endsWith('.twitter.com') ||
    hostname === 'x.com' ||
    hostname.endsWith('.x.com') ||
    hostname === 't.co' ||
    hostname.endsWith('.t.co');

  let platform: PlatformType;
  if (isFbDomain) {
    platform = 'facebook';
  } else if (isIgDomain) {
    platform = 'instagram';
  } else if (isTwitterDomain) {
    platform = 'twitter';
  } else {
    return {
      safe: false,
      platform: 'unknown',
      parsedUrl: parsed,
      error: 'Unsupported platform. ClipFatch currently specializes in Facebook, Instagram, and X (Twitter) videos, Reels, and clips.',
    };
  }

  // Resolve DNS to verify the target IP is not private/reserved (SSRF prevention)
  try {
    const addresses = await dns.lookup(hostname, { all: true });
    for (const record of addresses) {
      if (isPrivateOrReservedIp(record.address)) {
        return {
          safe: false,
          platform: 'unknown',
          parsedUrl: parsed,
          error: 'URL resolved to a private or restricted network address',
        };
      }
    }
  } catch {
    return {
      safe: false,
      platform: 'unknown',
      parsedUrl: parsed,
      error: 'Failed to resolve hostname DNS. Please verify the URL is accessible.',
    };
  }

  return { safe: true, platform, parsedUrl: parsed };
}

/**
 * Validates a media download URL against SSRF and private IP protection.
 */
export async function validateMediaDownloadUrl(rawUrl: string): Promise<{ safe: boolean; error?: string }> {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { safe: false, error: 'Only HTTPS and HTTP download URLs are allowed' };
    }

    const hostname = parsed.hostname.toLowerCase();

    // Must be in ALLOWED_MEDIA_HOSTS or match exact allowed CDN domain suffix
    const isAllowedCdn = ALLOWED_MEDIA_HOSTS.some(
      (d: string) => hostname === d || hostname.endsWith('.' + d)
    );
    if (!isAllowedCdn) {
      return { safe: false, error: 'Target media URL is not from an authorized media content distribution network.' };
    }

    // Check SSRF DNS
    const addresses = await dns.lookup(hostname, { all: true });
    for (const record of addresses) {
      if (isPrivateOrReservedIp(record.address)) {
        return { safe: false, error: 'Media URL resolved to a private or restricted network address' };
      }
    }

    return { safe: true };
  } catch {
    return { safe: false, error: 'Invalid media download URL' };
  }
}
