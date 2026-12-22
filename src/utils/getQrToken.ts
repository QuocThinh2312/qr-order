export function getQrTokenFromUrl(): string {
  const qrToken = new URLSearchParams(window.location.search).get('qrToken')?.trim() ?? '';
  return qrToken;
}
