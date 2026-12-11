/**
 * WebMCP (Model Context Protocol) Browser Integration
 * Exposes in-browser tools to autonomous AI agents via navigator.modelContext.registerTool()
 */

export interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, { type: string; description?: string; enum?: unknown[]; default?: unknown }>;
    required?: string[];
  };
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}

export function registerWebMcpTools(): void {
  if (typeof window === 'undefined') return;

  // Ensure navigator.modelContext container exists if not pre-injected by agent runner
  const nav = window.navigator as unknown as {
    modelContext?: {
      registerTool?: (tool: WebMcpTool) => void;
      getTools?: () => WebMcpTool[];
      tools?: WebMcpTool[];
    };
  };

  if (!nav.modelContext) {
    const toolRegistry: WebMcpTool[] = [];
    nav.modelContext = {
      registerTool: (tool: WebMcpTool) => {
        toolRegistry.push(tool);
      },
      getTools: () => toolRegistry,
      tools: toolRegistry,
    };
  }

  if (typeof nav.modelContext?.registerTool === 'function') {
    try {
      nav.modelContext.registerTool({
        name: 'analyze_video',
        description: 'Analyze a public video URL from Facebook, Instagram, or X and retrieve available resolutions and streams.',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: 'The public video or reel URL to analyze.',
            },
          },
          required: ['url'],
        },
        execute: async (params: Record<string, unknown>) => {
          const res = await fetch('/api/video-info', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: params.url }),
          });
          return await res.json();
        },
      });

      nav.modelContext.registerTool({
        name: 'download_video',
        description: 'Download video in 1080p, 720p, or 480p MP4 format with synchronized audio.',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: 'The public video URL.',
            },
            quality: {
              type: 'string',
              enum: ['1080p', '720p', '480p', 'best'],
              default: '1080p',
              description: 'Video resolution quality.',
            },
          },
          required: ['url'],
        },
        execute: async (params: Record<string, unknown>) => {
          return {
            downloadUrl: `/api/download?url=${encodeURIComponent(String(params.url))}&quality=${encodeURIComponent(String(params.quality || '1080p'))}`,
          };
        },
      });

      nav.modelContext.registerTool({
        name: 'extract_mp3',
        description: 'Extract MP3 audio soundtrack at 48, 128, or 320 kbps from a social media video.',
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              description: 'The public video URL.',
            },
            bitrate: {
              type: 'number',
              enum: [48, 128, 320],
              default: 128,
              description: 'Audio bitrate in kbps.',
            },
          },
          required: ['url'],
        },
        execute: async (params: Record<string, unknown>) => {
          return {
            downloadUrl: `/api/mp3?url=${encodeURIComponent(String(params.url))}&bitrate=${encodeURIComponent(String(params.bitrate || 128))}`,
          };
        },
      });

      nav.modelContext.registerTool({
        name: 'get_health',
        description: 'Check backend downloader and media processing operational health.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: async () => {
          const res = await fetch('/api/health');
          return await res.json();
        },
      });
    } catch (e) {
      console.warn('[WebMCP] Tool registration failed:', e);
    }
  }
}
