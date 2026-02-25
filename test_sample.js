#!/usr/bin/env node
/**
 * Sample E2E Test
 * Run: npm install && npm test
 */

const puppeteer = require('puppeteer');
const config = require('./test-config');
const TestHelpers = require('./test-helpers');

async function runStandaloneTest() {
    console.log('🧪 Sample 1: Standalone test (example.com)\n');

    const browser = await puppeteer.launch({
        headless: config.settings.headless,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    try {
        await page.goto('https://example.com');
        const title = await page.title();
        const passed = title === 'Example Domain';
        console.log(`   Title: "${title}"`);
        console.log(passed ? '   ✅ PASS\n' : '   ❌ FAIL\n');
        return passed;
    } finally {
        await browser.close();
    }
}

async function runHelperTest() {
    console.log('🧪 Sample 2: Using TestHelpers\n');

    const helpers = new TestHelpers();
    try {
        await helpers.initBrowser();
        await helpers.navigateTo('/');  // Uses config.baseUrl
        const content = await helpers.page.content();
        const passed = content.length > 0;
        await helpers.screenshot('sample-homepage.png');
        console.log(`   Page loaded, content length: ${content.length}`);
        console.log(passed ? '   ✅ PASS\n' : '   ❌ FAIL\n');
        return passed;
    } finally {
        await helpers.close();
    }
}

async function runLoginExample() {
    console.log('🧪 Sample 3: Login flow (placeholder - adapt to your app)\n');

    const helpers = new TestHelpers();
    try {
        await helpers.initBrowser();

        // If your app has /login, uncomment and adjust selectors:
        // await helpers.loginAsAdmin();
        // await helpers.navigateTo(config.routes.dashboard);
        // const passed = await helpers.elementExists('h1');

        // Placeholder: just navigate to baseUrl
        await helpers.navigateTo('/');
        const passed = true;
        console.log('   Navigate only (no login - add your app URL in test-config.js)');
        console.log(passed ? '   ✅ PASS\n' : '   ❌ FAIL\n');
        return passed;
    } finally {
        await helpers.close();
    }
}

(async () => {
    console.log('='.repeat(50));
    console.log('  faris-tests-skeleton - Sample E2E Tests');
    console.log('='.repeat(50));

    let passed = 0;
    let total = 0;

    total++;
    if (await runStandaloneTest()) passed++;

    total++;
    if (await runHelperTest()) passed++;

    total++;
    if (await runLoginExample()) passed++;

    console.log('='.repeat(50));
    console.log(`  Result: ${passed}/${total} passed`);
    console.log('='.repeat(50));
    process.exit(passed === total ? 0 : 1);
})();
