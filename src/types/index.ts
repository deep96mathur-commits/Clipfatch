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
  quality: string; // e.g. '1080p (Full HD)', '720p (HD)', '480p (SD)', '360p (Mobile)'
  resolution?: string; // e.g., '1920x1080', '1280x720', '854x480'
  height?: number;
  width?: number;
  filesize?: number;
  filesizeFormatted?: string;
  url: string;
  hasAudio?: boolean;
  hasVideo?: boolean;
  isHd?: boolean;
  isAudio?: boolean;
  audioBitrate?: number; // 128, 192, 320
  mediaType?: 'video' | 'audio';
  streamUrl?: string;
}

export interface VideoInfo {
  platform: PlatformType;
  platformLabel: string;
  id?: string;
  title: string | null;
  description?: string | null;
  author?: string | null;
  thumbnail: string | null;
  duration: number | null;
  durationFormatted: string | null;
  formats: VideoFormat[];
  audioFormats?: VideoFormat[];
  standardQuality?: VideoFormat | null;
  highQuality?: VideoFormat | null;
  downloadAvailable: boolean;
  message?: string;
  originalUrl: string;
  streamUrl?: string;
  aspectRatio?: '16:9' | '9:16' | '1:1';
}

export interface ApiError {
  code: string;
  message: string;
  details?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

export type ModalType = 'privacy' | 'terms' | 'copyright' | null;
