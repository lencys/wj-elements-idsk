const test = require('node:test');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium, webkit } = require('playwright');

for (const engine of [chromium, webkit]) {
    test(engine.name() + ' lets the header grow and keeps its drawer at viewport height', { timeout: 60000 }, async t => {
        const browser = await engine.launch();
        t.after(() => browser.close());
        const page = await browser.newPage();
        let resume;
        const pending = new Promise(resolve => { resume = resolve; });
        await page.route('**/wje-master.js', async route => {
            await pending;
            await route.continue();
        });
        await page.goto(pathToFileURL(resolve(__dirname, '../index.html')).href, { waitUntil: 'domcontentloaded' });
        try {
            // WebKit can fire DOMContentLoaded before it applies the document styles.
            await page.waitForFunction(() => getComputedStyle(document.querySelector('#hladat')).display === 'flex');
            assert.ok(await page.locator('h1').isVisible());
            assert.ok(await page.locator('#hladat wje-button').isHidden());
            assert.ok(await page.locator('.services h3').first().isHidden());
        } finally {
            resume();
        }
        await page.evaluate(() => wjReady);
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => document.fonts.ready);
        assert.ok(await page.locator('#hladat wje-button').isVisible());
        assert.ok(await page.locator('.services h3').first().isVisible());
        const header = page.locator('idsk-header');
        const info = header.locator('idsk-header-bar [data-info]');
        const panel = header.locator('#mobile [part~="sliding-container"]');

        for (const [width, height, trigger] of [[1440, 900, '[data-login]'], [390, 844, '#menu']]) {
            await page.setViewportSize({ width, height });
            const collapsed = await header.boundingBox();
            await info.click();
            assert.ok((await header.boundingBox()).height > collapsed.height);
            await info.click();
            assert.equal((await header.boundingBox()).height, collapsed.height);

            await header.locator(trigger).click();
            await header.locator('#mobile [part~="sliding-container"][aria-hidden="false"]').waitFor();
            const bounds = await panel.boundingBox();
            assert.equal(Math.round(bounds.y), 0);
            assert.equal(Math.round(bounds.height), height);
            await page.keyboard.press('Escape');
            await panel.waitFor({ state: 'hidden' });
        }
    });

    test(engine.name() + ' marks the current page on the menu links and keeps the footer logo legible', async t => {
        const browser = await engine.launch();
        t.after(() => browser.close());
        const page = await browser.newPage();
        for (const file of ['index.html', 'pages/katalog.html']) {
            const url = pathToFileURL(resolve(__dirname, '..', file)).href;
            await page.goto(url);
            await page.evaluate(() => wjReady);
            const header = page.locator('idsk-header');
            for (const menu of ['#nav', '#mobile']) {
                const current = header.locator(menu + ' a[role="menuitem"][aria-current="page"]');
                assert.equal(await current.getAttribute('href'), url);
                const highlighted = header.locator(menu + ' wje-menu-item[data-current]');
                assert.equal(await highlighted.getAttribute('href'), url);
            }
            assert.equal(await header.locator('wje-menu-item[role="none"][aria-current]').count(), 0);

            const logo = page.locator('idsk-footer .city-logo');
            await logo.locator('img').evaluate(img => img.decode());
            for (const part of [logo, logo.locator('small')]) {
                assert.equal(await part.evaluate(el => getComputedStyle(el).color), 'rgb(33, 33, 33)');
            }
        }
    });

    test(engine.name() + ' opens bundled pages and images from disk', async t => {
        const browser = await engine.launch();
        t.after(() => browser.close());
        const page = await browser.newPage();
        const home = pathToFileURL(resolve(__dirname, '../index.html')).href;
        await page.goto(new URL('pages/pobyt.html', home).href);
        await page.evaluate(() => wjReady);
        const breadcrumb = page.locator('wje-breadcrumb').first().locator('a');
        assert.equal(await breadcrumb.getAttribute('href'), home);
        await page.locator('wje-button[href="../index.html#sluzby"]').click();
        await page.waitForURL(home + '#sluzby');
        await page.evaluate(() => wjReady);
        await page.locator('wje-img[src="assets/lipovy-brod.webp"] img').evaluate(img => img.decode());

        const blocked = await page.evaluate(async () => {
            const group = document.createElement('div');
            for (const href of ['../index.html', 'assets/other.html', 'pages/other.txt']) {
                const link = document.createElement('wje-button');
                link.setAttribute('href', href);
                group.append(link);
            }
            document.body.append(group);
            await loadLocalResources(group);
            return [...group.children].some(link => link.native.hasAttribute('href'));
        });
        assert.equal(blocked, false);
    });

    test(engine.name() + ' renders all IDSK elements through WJElement', { timeout: 90000 }, async t => {
        const browser = await engine.launch();
        t.after(() => browser.close());
        const page = await browser.newPage();
        const errors = [];
        const seen = new Set();
        page.on('pageerror', error => errors.push(error.message));

        for (const name of ['rezervacia', 'tituly']) {
            const url = pathToFileURL(resolve(__dirname, '../pages', name + '.html'));
            await page.goto(url.href);
            await page.evaluate(() => wjReady);
            const elements = await page.evaluate(async () => {
                const { WJElement } = await wjElements;
                const hosts = [...document.querySelectorAll('idsk-header, idsk-footer, idsk-stepper, ' +
                    'idsk-notification-banner, idsk-error-summary, idsk-title-fields')];
                hosts.push(document.querySelector('idsk-header').context.querySelector('idsk-header-bar'));
                hosts.push(document.querySelector('idsk-footer').feedback);

                const preloads = document.head.querySelectorAll('link[rel="preload"][as="style"]');
                const styles = new Set([...preloads].map(link => link.href));
                return Promise.all(hosts.map(async host => {
                    await host.updateComplete;
                    if (!(host instanceof WJElement)) throw Error(host.localName + ' must extend WJElement');
                    if (host.context !== host.shadowRoot || !host.shadowRoot.firstElementChild) {
                        throw Error(host.localName + ' must render in its shadow root');
                    }
                    const stylesheet = host.shadowRoot.querySelector('link[rel="stylesheet"]');
                    if (!styles.has(stylesheet?.href)) {
                        throw Error(host.localName + ' stylesheet must be preloaded');
                    }
                    return host.localName;
                }));
            });
            elements.forEach(tag => seen.add(tag));

            if (name === 'rezervacia') {
                const stepper = page.locator('idsk-stepper');
                const first = await stepper.locator('a').first().elementHandle();
                await stepper.evaluate(host => {
                    host.setAttribute('current', '2');
                    host.setAttribute('expanded', '');
                });
                await stepper.locator('wje-accordion-item.expanded').waitFor();
                assert.equal(await stepper.locator('a').nth(1).getAttribute('aria-current'), 'step');
                assert.ok(await first.evaluate(link => link.isConnected));

                const banner = page.locator('idsk-notification-banner').first();
                await banner.evaluate(host => host.setAttribute('type', 'success'));
                await banner.locator('.banner wje-icon[name="circle-check"]').waitFor({ state: 'attached' });
            }

            // Changing the footer layout must preserve the nested feedback form.
            const footer = page.locator('idsk-footer');
            assert.ok(await footer.evaluate(host => {
                const feedback = host.feedback;
                host.setAttribute('columns', '3');
                return host.feedback === feedback;
            }));
            await footer.locator('.footer-columns div:nth-child(3)').waitFor();
            assert.equal(await footer.locator('.footer-columns div:visible').count(), 3);
            await page.waitForLoadState('networkidle');
        }

        assert.equal(seen.size, 8);
        assert.deepEqual(errors, []);
    });
}
