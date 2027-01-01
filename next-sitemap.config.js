/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://sandybuns.netlify.app',
  generateRobotsTxt: true,
  outDir: './public',
  exclude: ['/icon.svg'],
  // Google ignores these two, so leave them out.
  changefreq: undefined,
  priority: undefined,
};
