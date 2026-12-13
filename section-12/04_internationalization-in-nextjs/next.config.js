const createNextIntlPlugin = require('next-intl/plugin');
 // localization setupp
const withNextIntl = createNextIntlPlugin();
 
/** @type {import('next').NextConfig} */
const nextConfig = {};
 
module.exports = withNextIntl(nextConfig);
