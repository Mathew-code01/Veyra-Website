import { redirectToDesktopDownload } from '@/lib/releases/download-redirect';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  context: { params: Promise<{ platform: string }> },
) {
  const { platform } = await context.params;
  return redirectToDesktopDownload(request.url, platform);
}
