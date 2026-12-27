const test = require('node:test');
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium, webkit } = require('playwright');

for (const engine of [chromium, webkit]) {
    test(engine.name() + ' keeps the header drawer at viewport height', { timeout: 60000 }, async t => {
        const browser = await engine.launch();
        t.after(() => browser.close());
        const page = await browser.newPage();
        await page.goto(pathToFileURL(resolve(__dirname, '../index.html')).href);
        await page.evaluate(() => wjReady);
        const header = page.locator('idsk-header');
        const panel = header.locator('#mobile [part~="sliding-container"]');

        for (const [width, height, trigger] of [[1440, 900, '[data-login]'], [390, 844, '#menu']]) {
            await page.setViewportSize({ width, height });
            await header.locator(trigger).click();
            await header.locator('#mobile [part~="sliding-container"][aria-hidden="false"]').waitFor();
            const bounds = await panel.boundingBox();
            assert.equal(Math.round(bounds.y), 0);
            assert.equal(Math.round(bounds.height), height);
            await page.keyboard.press('Escape');
            await panel.waitFor({ state: 'hidden' });
        }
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

                return Promise.all(hosts.map(async host => {
                    await host.updateComplete;
                    if (!(host instanceof WJElement)) throw Error(host.localName + ' must extend WJElement');
                    if (host.context !== host.shadowRoot || !host.shadowRoot.firstElementChild) {
                        throw Error(host.localName + ' must render in its shadow root');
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
