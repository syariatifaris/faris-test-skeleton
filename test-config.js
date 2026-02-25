/**
 * Test Configuration
 * Update baseUrl, credentials, and routes for your app
 */

module.exports = {
    baseUrl: process.env.BASE_URL || 'https://example.com',

    credentials: {
        admin: {
            email: process.env.ADMIN_EMAIL || 'admin@example.com',
            password: process.env.ADMIN_PASSWORD || 'changeme'
        },
        user: {
            email: process.env.USER_EMAIL || 'user@example.com',
            password: process.env.USER_PASSWORD || 'changeme'
        }
    },

    settings: {
        headless: process.env.HEADLESS !== 'false',
        timeout: 30000,
        viewport: {
            desktop: { width: 1920, height: 1080 },
            tablet:  { width: 768, height: 1024 },
            mobile:  { width: 375, height: 667 }
        },
        screenshotPath: './screenshots',
        waitForNavigation: 'networkidle2'
    },

    routes: {
        login: '/login',
        home: '/',
        dashboard: '/dashboard'
    }
};
