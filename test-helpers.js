/**
 * Test Helpers - Reusable browser actions
 * Initialize browser, login, navigate, wait, screenshot
 */

const puppeteer = require('puppeteer');
const config = require('./test-config');
const fs = require('fs');

class TestHelpers {
    constructor() {
        this.browser = null;
        this.page = null;
        this.isLoggedIn = false;
    }

    async initBrowser() {
        this.browser = await puppeteer.launch({
            headless: config.settings.headless,
            args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
        });
        this.page = await this.browser.newPage();
        await this.page.setViewport(config.settings.viewport.desktop);
        this.page.setDefaultTimeout(config.settings.timeout);
        return this.page;
    }

    async login(email, password) {
        if (!this.page) await this.initBrowser();

        await this.page.goto(`${config.baseUrl}${config.routes.login}`, {
            waitUntil: config.settings.waitForNavigation
        });

        await this.page.waitForSelector('#email, input[name="email"], input[type="email"]', { timeout: 10000 });
        await this.page.type('#email, input[name="email"]', email, { delay: 50 });
        await this.page.type('#password, input[name="password"]', password, { delay: 50 });
        await this.page.click('button[type="submit"], input[type="submit"]');
        await this.page.waitForNavigation({ waitUntil: config.settings.waitForNavigation }).catch(() => {});

        this.isLoggedIn = true;
        return true;
    }

    async loginAsAdmin() {
        return this.login(config.credentials.admin.email, config.credentials.admin.password);
    }

    async navigateTo(route) {
        if (!this.page) await this.initBrowser();
        await this.page.goto(`${config.baseUrl}${route}`, {
            waitUntil: config.settings.waitForNavigation
        });
    }

    async waitForElement(selector, timeout = 10000) {
        await this.page.waitForSelector(selector, { timeout });
        return this.page.$(selector);
    }

    async elementExists(selector) {
        const el = await this.page.$(selector);
        return el !== null;
    }

    async click(selector) {
        await this.page.waitForSelector(selector, { timeout: 5000 });
        await this.page.click(selector);
    }

    async getElementText(selector) {
        return this.page.$eval(selector, el => el.textContent.trim());
    }

    async screenshot(filename) {
        const dir = config.settings.screenshotPath;
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        const path = `${dir}/${filename}`;
        await this.page.screenshot({ path, fullPage: true });
        return path;
    }

    async close() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
            this.page = null;
            this.isLoggedIn = false;
        }
    }
}

module.exports = TestHelpers;
