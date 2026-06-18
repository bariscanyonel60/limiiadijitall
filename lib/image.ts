export const remoteImageHosts = ["images.unsplash.com", "res.cloudinary.com"] as const;

export type RemoteImageHost = (typeof remoteImageHosts)[number];

export function isRemoteImageUrl(src: string): boolean {
  if (!src.startsWith("http://") && !src.startsWith("https://")) {
    return false;
  }

  try {
    const { hostname } = new URL(src);
    return remoteImageHosts.includes(hostname as RemoteImageHost);
  } catch {
    return false;
  }
}
