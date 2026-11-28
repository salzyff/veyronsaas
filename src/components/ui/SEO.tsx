import { Helmet } from "react-helmet-async";
import { SITE_CONFIG } from "@/config/site";

interface SEOProps {
  title: string;
  description: string;
  path: string;
}

const SITE_NAME = SITE_CONFIG.name;
const SITE_URL = SITE_CONFIG.productionUrl;

export const SEO = ({ title, description, path }: SEOProps) => {
  const ogUrl = SITE_URL ? `${SITE_URL}${path}` : undefined;
  const canonicalUrl = SITE_URL ? `${SITE_URL}${path}` : undefined;

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      {ogUrl && <meta property="og:url" content={ogUrl} />}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
    </Helmet>
  );
};
