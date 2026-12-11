import type { Request, Response } from 'express';
import { streamAudioToClient } from '../services/downloadService.js';
import { validateAndClassifyUrl } from '../utils/ssrfGuard.js';

export async function mp3Handler(req: Request, res: Response) {
  const rawUrl = String(req.query.url || '');
  const title = String(req.query.title || '');
  const rawBitrate = req.query.bitrate ? parseInt(req.query.bitrate as string, 10) : 128;
  const bitrate = [48, 128, 320].includes(rawBitrate) ? rawBitrate : 128;

  if (!rawUrl) {
    return res.status(400).json({ success: false, error: { message: 'Link is required.' } });
  }

  const validation = await validateAndClassifyUrl(rawUrl);
  if (!validation.safe) {
    return res.status(400).json({ success: false, error: { message: validation.error || 'Invalid or unsupported link.' } });
  }

  try {
    await streamAudioToClient(rawUrl, res, title, bitrate, rawUrl);
  } catch (err: unknown) {
    if (!res.headersSent) {
      res.status(502).json({
        success: false,
        error: {
          message: (err as Error)?.message || 'MP3 audio extraction failed. Please try again.',
        },
      });
    }
  }
}
