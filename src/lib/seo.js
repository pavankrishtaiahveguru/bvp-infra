import { SITE_NAME } from "@/data/site";

// Per-route metadata. The canonical is the route path; metadataBase (layout) makes it absolute.
// Route-level openGraph/twitter replace the root ones, so the shared share image is set here.
const shareImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: SITE_NAME };

export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: path, type: "website", siteName: SITE_NAME, locale: "en_IN", images: [shareImage] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [shareImage.url] },
  };
}
