/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicit rather than implicit: every canonical, sitemap entry and internal
  // link is written without a trailing slash, so pin the behaviour that makes
  // them agree. Changing this later would invalidate canonicals.
  trailingSlash: false,

  // Old slugs from before the keyword pass (Dec 2026). Some were already
  // indexed, so each one points permanently at its replacement.
  async redirects() {
    return [
      ["/automatizace-faktur", "/vytezovani-faktur"],
      ["/automatizace-e-mailu-a-poptavek", "/automaticke-odpovedi-na-poptavky"],
      ["/automatizace-nabidek", "/tvorba-cenovych-nabidek"],
      ["/ai-firemni-znalosti", "/ai-chatbot-pro-firmy"],
      ["/ai-automatizace-pro-hotely", "/ai-pro-hotely"],
      ["/ai-pro-svatebni-mista-a-zamky", "/ai-pro-svatebni-mista"],
      ["/ai-pro-autoservisy-a-autosalony", "/ai-pro-autoservisy"],
      ["/en/invoice-automation", "/en/invoice-data-extraction"],
      ["/en/email-and-inquiry-automation", "/en/automated-inquiry-replies"],
      ["/en/quote-automation", "/en/ai-quote-generation"],
      ["/en/ai-company-knowledge-base", "/en/ai-chatbot-for-companies"],
      ["/en/ai-automation-for-hotels", "/en/ai-for-hotels"],
      ["/en/ai-for-car-services-and-dealerships", "/en/ai-for-car-services"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
