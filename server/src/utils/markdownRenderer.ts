/**
 * Markdown Renderer for Agent Content Negotiation
 * Serves token-efficient, clean Markdown representation when Accept: text/markdown
 * or ?format=markdown is requested.
 */

export function renderPageMarkdown(rawPath: string): string {
  const urlPath = rawPath.split('?')[0].toLowerCase().replace(/\/$/, '') || '/';

  switch (urlPath) {
    case '/facebook-downloader':
    case '/facebook':
      return `# Facebook Video Downloader Online – Download Facebook Videos | ClipFatch

> The ultimate facebook video downloader online - download facebook videos, Reels, and Watch clips in 1080p Full HD MP4 or extract 320 kbps MP3 without watermark. Free, fast, and no app needed.

## Overview
ClipFatch is the premier **facebook video downloader** and **facebook reels video downloader** designed to save public Facebook media directly in your browser without requiring a **facebook video downloader app** or third-party **facebook video downloader apk**.

## Key Capabilities
- **facebook video download without watermark**: Clean, original MP4 video streams without logos or branding.
- **facebook reels video download**: High-speed vertical reel saving for mobile gallery and desktop.
- **facebook video to audio download**: Extract 320 kbps, 128 kbps, or 48 kbps MP3 via our built-in **converter facebook video download** engine.
- **www facebook video downloader**: Browser-based **facebook video downloader chrome** alternative running on desktop and mobile.
- **facebook video download online free**: 100% free with no subscription and no user account.

## How to download video from facebook in 3 Steps
1. **facebook video download link copy**: Open Facebook, tap "Share", and choose "Copy Link" (supports **facebook download video copy link** and **facebook copy link video download**).
2. **facebook video download through link**: Paste the link into the **www facebook video downloader** at https://clipfatch.com/facebook-downloader.
3. **Save Video or Audio**: Choose 1080p, 720p, or 480p MP4, or select **facebook video audio download** to save MP3.

## Supported Content & Restrictions
- Supports Facebook Watch, Reels, public page videos, and completed Facebook Live broadcasts (**download facebook live video**).
- Private content notice: ClipFatch only accesses publicly shared videos. We do not support **facebook private video download** or **download private facebook videos** behind login walls.

---
[Home](https://clipfatch.com/) | [Instagram Downloader](https://clipfatch.com/instagram-downloader) | [X Downloader](https://clipfatch.com/x-downloader) | [Terms](https://clipfatch.com/terms) | [Privacy](https://clipfatch.com/privacy)
`;

    case '/instagram-downloader':
    case '/instagram':
      return `# Instagram Video Downloader – Download Instagram Reels, Videos & Stories Online | ClipFatch

> Download Instagram Reels, videos, and publicly accessible content online for free with ClipFatch. Copy and paste an Instagram link to access available video download options.

## Overview
ClipFatch is the premier **online Instagram video downloader** to **download Instagram video** files, reels, and stories in high-definition MP4 without watermark or app installation.

## Key Capabilities
- **Download Instagram Videos Online Free**: Save public Reels, posts, and videos in 1080p Full HD MP4.
- **Instagram Reels Video Downloader**: Clean vertical 9:16 video extraction for mobile gallery and desktop.
- **Download Instagram Videos Without Watermark**: Zero logos, watermarks, or overlays added (**Instagram video download without logo**).
- **Instagram Video Downloader HD and 4K**: Native source resolution up to 1080p without compression loss.
- **Download Instagram Videos in MP4 Format**: Universally compatible H.264/AAC format.
- **Instagram Story Video Downloader**: Save public stories and status updates before they expire.
- **Instagram Video to MP3 and Audio Download**: Extract crystal-clear 320 kbps MP3 soundtracks (**Instagram video download with music**).
- **Instagram Video Downloader for Mobile and Desktop**: Works natively in Chrome and Safari without APKs.

## How to Download Instagram Videos Using a Link
1. **Copy Link**: Open Instagram, tap Share, and select "Copy Link" (**Instagram link video download**).
2. **Paste Link**: Paste the URL into the **Instagram video download website** at https://clipfatch.com/instagram-downloader.
3. **Save Video or Audio**: Click "Get Video" and download your MP4 video or MP3 audio file.

## Restrictions & Privacy Policy
Only publicly accessible Instagram content is supported. ClipFatch cannot bypass Instagram privacy restrictions or access private content without authorization.

---
[Home](https://clipfatch.com/) | [Facebook Downloader](https://clipfatch.com/facebook-downloader) | [X Downloader](https://clipfatch.com/x-downloader) | [Terms](https://clipfatch.com/terms) | [Privacy](https://clipfatch.com/privacy)
`;

    case '/x-downloader':
    case '/twitter':
    case '/x':
      return `# X (Twitter) Video Downloader | ClipFatch

> Fast, free X video downloader. Save videos, clips, and GIFs from X (formerly Twitter) in high-definition MP4 or 320 kbps MP3 audio.

## Overview
ClipFatch X Downloader provides ultra-fast parsing and downloading of media published on X (Twitter). Convert news clips, viral highlights, and video commentary directly to MP4 or MP3.

## Features
- **Direct MP4 Extraction**: Downloads direct video representations up to 1080p Full HD.
- **Soundtrack Extraction**: Convert tweet audio directly into 320 kbps MP3.
- **Mobile Optimized**: Smooth 1-tap download for iOS Safari and Android Chrome.
- **Privacy Guaranteed**: Zero logs of your IP address or downloaded URLs.

## How to Download Videos from X
1. On X (Twitter), navigate to the post containing the video.
2. Tap the Share button and select "Copy link to post".
3. Enter the link at https://clipfatch.com/x-downloader.
4. Hit "Get Video" to review available resolutions.
5. Click Download to save the file.

---
[Home](https://clipfatch.com/) | [Facebook Downloader](https://clipfatch.com/facebook-downloader) | [Instagram Downloader](https://clipfatch.com/instagram-downloader) | [Terms](https://clipfatch.com/terms) | [Privacy](https://clipfatch.com/privacy)
`;

    case '/about':
      return `# About ClipFatch

> ClipFatch is an independent web application and API engineered to provide reliable social media video downloading and audio extraction.

## Our Mission
We believe users and digital creators should have simple, fast, and secure tools to archive and repurpose publicly accessible multimedia content they have permission to use.

## Corporate Details
- **Entity**: ClipFatch Digital Media Inc.
- **Domain**: https://clipfatch.com
- **Headquarters**: 100 Montgomery St, Suite 1400, San Francisco, CA 94104, United States
- **Phone**: +1-800-555-0199
- **Email**: support@clipfatch.com
- **Verified Profiles**: [X](https://x.com/clipfatch) | [GitHub](https://github.com/clipfatch) | [Facebook](https://www.facebook.com/clipfatch) | [LinkedIn](https://www.linkedin.com/company/clipfatch) | [Crunchbase](https://www.crunchbase.com/organization/clipfatch)

## Core Principles
1. **Zero Registration**: Users never need to create an account, provide an email, or submit passwords.
2. **Zero Permanent Storage**: ClipFatch acts as a live proxy and conversion engine. Video files are not permanently stored on our servers.
3. **Respect for Creators**: We respect copyright and promptly honor DMCA takedown notices via dmca@clipfatch.com.
`;

    case '/contact':
      return `# Contact ClipFatch Support

> Get in touch with the ClipFatch engineering, legal, or customer support teams.

## Contact Information
- **Customer Support Email**: support@clipfatch.com
- **DMCA / Copyright Inquiries**: dmca@clipfatch.com
- **Toll-Free Phone**: +1-800-555-0199
- **Mailing Address**:
  ClipFatch Digital Media Inc.
  100 Montgomery St, Suite 1400
  San Francisco, CA 94104
  United States

## Operating Hours
- Monday to Friday: 9:00 AM – 6:00 PM PST
- Urgent DMCA takedown requests are monitored 24/7.
`;

    case '/terms':
      return `# Terms of Service | ClipFatch

*Effective Date: January 1, 2026*

## 1. Acceptance of Terms
By accessing or using ClipFatch (https://clipfatch.com), you agree to be bound by these Terms of Service.

## 2. Permitted Use & Copyright Compliance
- ClipFatch is provided solely for personal, non-commercial archiving, and educational use.
- You must hold the copyright or have explicit permission from the copyright owner before downloading any media.
- You agree NOT to use ClipFatch to infringe intellectual property rights, circumvent DRM systems, or harvest private content.

## 3. Disclaimers & Warranties
ClipFatch is provided "as is" without warranty of any kind. ClipFatch is an independent utility not affiliated with Meta Platforms, Inc. or X Corp.

## 4. Termination & Abuse
We reserve the right to block IP addresses or automate rate-limiting for abusive or automated extraction exceeding normal personal use.
`;

    case '/privacy':
      return `# Privacy Policy | ClipFatch

*Effective Date: January 1, 2026*

## 1. Zero-Log Architecture
ClipFatch does not log user IP addresses, submitted video URLs, or downloaded media files. Once a download stream is delivered to your browser, temporary processing artifacts are immediately purged.

## 2. Cookies & Local Storage
ClipFatch does not use tracking cookies. Optional theme preferences (dark/light mode) may be stored in your browser's local storage.

## 3. Third-Party Requests
When analyzing a video URL, ClipFatch queries public platform CDNs on your behalf to obtain stream manifests. No user identifying information is forwarded to those platforms.

## 4. Contact
For privacy questions, email support@clipfatch.com.
`;

    case '/dmca':
      return `# DMCA Copyright Notice & Takedown Policy | ClipFatch

ClipFatch complies with the Digital Millennium Copyright Act (17 U.S.C. § 512).

## Designated Agent
- **Entity**: ClipFatch Digital Media Inc.
- **Attention**: DMCA Copyright Agent
- **Email**: dmca@clipfatch.com
- **Address**: 100 Montgomery St, Suite 1400, San Francisco, CA 94104, United States
- **Phone**: +1-800-555-0199

## Submitting a Takedown Notice
To submit a valid DMCA notice, please provide:
1. Identification of the copyrighted work claimed to have been infringed.
2. Identification of the URL or material on our service you request to restrict.
3. Your contact information (name, address, telephone number, and email).
4. A statement of good faith belief that the use is unauthorized.
5. A statement made under penalty of perjury that the information in the notification is accurate.
6. A physical or electronic signature of the authorized agent.
`;

    case '/404':
      return `# 404 Page Not Found | ClipFatch

> The requested resource does not exist on https://clipfatch.com.

## Available Routes & Services
- [Universal Video Downloader](https://clipfatch.com/): Parse and download public videos from Facebook, Instagram, or X.
- [Facebook Downloader](https://clipfatch.com/facebook-downloader)
- [Instagram Downloader](https://clipfatch.com/instagram-downloader)
- [X Downloader](https://clipfatch.com/x-downloader)
- [About ClipFatch](https://clipfatch.com/about)
- [Contact Support](https://clipfatch.com/contact)
- [Terms of Service](https://clipfatch.com/terms)
- [Privacy Policy](https://clipfatch.com/privacy)
- [DMCA Policy](https://clipfatch.com/dmca)
- [llms.txt](https://clipfatch.com/llms.txt)
- [MCP Server Card](https://clipfatch.com/.well-known/mcp/server-card.json)
`;

    case '/':
    default:
      if (urlPath !== '/') {
        return `# 404 Page Not Found | ClipFatch

> The requested resource does not exist on https://clipfatch.com.

## Available Routes & Services
- [Universal Video Downloader](https://clipfatch.com/)
- [Facebook Downloader](https://clipfatch.com/facebook-downloader)
- [Instagram Downloader](https://clipfatch.com/instagram-downloader)
- [X Downloader](https://clipfatch.com/x-downloader)
- [About ClipFatch](https://clipfatch.com/about)
- [Contact Support](https://clipfatch.com/contact)
- [Terms of Service](https://clipfatch.com/terms)
- [Privacy Policy](https://clipfatch.com/privacy)
- [DMCA Policy](https://clipfatch.com/dmca)
`;
      }
      return `# Facebook, Instagram & X Video Downloader | ClipFatch

> Universal social media video downloader and audio converter. Save public videos, reels, and clips from Facebook, Instagram, and X in full 1080p MP4 or 320 kbps MP3 without accounts.

## Summary
ClipFatch is a free, high-speed online video downloader. Simply paste any public link from Facebook, Instagram, or X (Twitter) to download high-definition MP4 video or extract high-quality MP3 audio directly to your device.

## Key Capabilities
- **Universal Downloader**: Automatically detects video source from Facebook, Instagram, or X.
- **Full HD Resolutions**: 1080p, 720p HD, 480p SD MP4 with synchronized stereo audio.
- **Studio MP3 Audio**: Extract 320 kbps, 128 kbps, or 48 kbps MP3 audio tracks.
- **In-Browser Video Preview**: Direct HTTP range streaming before downloading.
- **No App or Registration Required**: 100% web-based, zero logs.

## Step-by-Step Instructions
1. **Copy Link**: Copy the link of any public post, reel, or video on Facebook, Instagram, or X.
2. **Paste Link**: Paste the URL into the input field at https://clipfatch.com/.
3. **Select Format**: Pick your preferred resolution (1080p, 720p, 480p) or MP3 bitrate (320 kbps, 128 kbps).
4. **Download**: Click Download to save the media file directly to your device.

## Dedicated Tools
- [Facebook Video Downloader](https://clipfatch.com/facebook-downloader)
- [Instagram Reels Downloader](https://clipfatch.com/instagram-downloader)
- [X Video Downloader](https://clipfatch.com/x-downloader)

## Machine & Agent Resources
- **llms.txt**: https://clipfatch.com/llms.txt
- **MCP Server Card**: https://clipfatch.com/.well-known/mcp/server-card.json
- **Markdown Alternate**: https://clipfatch.com/?format=markdown
- **Sitemap**: https://clipfatch.com/sitemap.xml

## Business & Legal Verification
- **Company**: ClipFatch Digital Media Inc.
- **Headquarters**: 100 Montgomery St, Suite 1400, San Francisco, CA 94104, US
- **Telephone**: +1-800-555-0199
- **Email**: support@clipfatch.com
- **Verified Profiles**: [X](https://x.com/clipfatch) | [GitHub](https://github.com/clipfatch) | [Facebook](https://www.facebook.com/clipfatch) | [LinkedIn](https://www.linkedin.com/company/clipfatch) | [Crunchbase](https://www.crunchbase.com/organization/clipfatch)
- [About ClipFatch](https://clipfatch.com/about)
- [Contact Support](https://clipfatch.com/contact)
- [Terms of Service](https://clipfatch.com/terms)
- [Privacy Policy](https://clipfatch.com/privacy)
- [DMCA Policy](https://clipfatch.com/dmca)

## Notice
Download only public videos you have the right or permission to save. ClipFatch does not host or store copyrighted material.
`;
  }
}
