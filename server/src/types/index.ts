export type PlatformType =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'tiktok'
  | 'twitter'
  | 'reddit'
  | 'vimeo'
  | 'direct'
  | 'unknown';

export interface VideoFormat {
  id: string;
  format: string; // 'MP4' or 'MP3'
  quality: string; // e.g. '1080p (Full HD)', '720p (HD)', '480p (SD)', '360p (Mobile)', '320 kbps', '192 kbps', '128 kbps'
  resolution?: string; // e.g. '1920x1080', '1280x720', '854x480', '640x360'
  height?: number; // numeric height (1080, 720, 480, 360)
  width?: number;
  fps?: number;
  filesize?: number; // size in bytes
  filesizeFormatted?: string; // e.g. '18.4 MB'
  url: string; // direct media URL or streaming source
  hasAudio?: boolean;
  hasVideo?: boolean;
  isHd?: boolean;
  isAudio?: boolean; // true for MP3 audio tracks
  audioBitrate?: number; // e.g. 128, 192, 320
  mediaType?: 'video' | 'audio';
  streamUrl?: string; // in-browser playable stream endpoint (/api/stream)
}

export interface VideoInfoResult {
  platform: PlatformType;
  platformLabel: string;
  id?: string;
  title: string | null;
  description?: string | null;
  author?: string | null;
  thumbnail: string | null;
  duration: number | null; // in seconds
  durationFormatted: string | null; // e.g. "01:24"
  formats: VideoFormat[];
  audioFormats?: VideoFormat[];
  standardQuality?: VideoFormat | null;
  highQuality?: VideoFormat | null;
  downloadAvailable: boolean;
  message?: string;
  originalUrl: string;
  streamUrl?: string; // streaming endpoint for in-browser playback
  aspectRatio?: '16:9' | '9:16' | '1:1';
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: string;
  };
}
