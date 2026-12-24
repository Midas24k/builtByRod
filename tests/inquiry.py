"""Run with Python Playwright and Chromium against a mocktest static export."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in (375, 1280):
        page = browser.new_page(viewport={'width': width, 'height': 820})
        page.set_default_timeout(4000)
        calls = []

        def intercept(route):
            url = route.request.url
            if url == 'https://formspree.io/f/mocktest':
                calls.append(route)
            elif url.startswith('https://local.test/'):
                path = Path('out') / url.split('?', 1)[0].removeprefix('https://local.test/')
                if path.is_dir():
                    path /= 'index.html'
                if path.is_file():
                    route.fulfill(path=path)
                else:
                    route.abort()
            else:
                route.abort()

        page.route('**/*', intercept)
        page.goto('https://local.test/start/')
        page.click('#use-estimate')
        estimate = page.input_value('#message')
        assert estimate
        prepare = page.locator('#contact-form [type=submit]')
        page.fill('#name', 'Test User')
        page.fill('#email', 'test@example.com')
        for field, value in [('email', 'wrong'), ('website', 'ftp://example.com'),
                             ('name', '   '), ('message', '   ')]:
            selector = '#' + field
            old = page.input_value(selector)
            page.fill(selector, value)
            prepare.click()
            assert not page.is_visible('#brief-actions') and not calls
            page.fill(selector, old)
        prepare.click()
        with page.expect_download() as download:
            page.click('#download-brief')
        assert estimate in download.value.path().read_text()
        send = page.locator('#brief-actions button').first
        for count, result in enumerate([None, (429, True), (200, False), (200, True)], 1):
            send.evaluate('(b)=>{b.click(); b.click()}')
            expect(send).to_be_disabled()
            page.wait_for_timeout(200)
            assert len(calls) == count
            route = calls[-1]
            assert b'test@example.com' in route.request.post_data_buffer
            if result:
                route.fulfill(status=result[0], json={'ok': result[1]},
                              headers={'Access-Control-Allow-Origin': '*'})
            else:
                route.abort()
            if count < 4:
                expect(send).to_have_text('Try again')
                assert page.input_value('#message') == estimate
            else:
                expect(send).to_have_text('Request accepted')
                expect(send).to_be_disabled()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        print(width, 'passed')
        page.close()
