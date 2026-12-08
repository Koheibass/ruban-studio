
/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: "https://pianostudio-ruban.com",
    generateRobotsTxt: true, // (optional)
    // noindex にしているページはサイトマップに載せない
    exclude: ['/terms', '/thanks'],
    // ...other options
};