"""Run with Python Playwright and Chromium against an intercepted static export."""
from email.parser import BytesParser
from email.policy import default
from os import getenv
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

endpoint = "https://formspree.io/f/" + getenv("EXPECTED_FORMSPREE_ID", "mocktest")


def payload(request):
    assert request.method == "POST"
    assert request.headers["accept"] == "application/json"
    header = "Content-Type: " + request.headers["content-type"] + "\r\n\r\n"
    body = BytesParser(policy=default).parsebytes(header.encode() + request.post_data_buffer)
    return [(part.get_param("name", header="content-disposition"),
             part.get_payload(decode=True).decode().replace("\r\n", "\n"))
            for part in body.iter_parts()]


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for width in (375, 1280):
        page = browser.new_page(viewport={'width': width, 'height': 820})
        page.set_default_timeout(4000)
        calls = []

        def intercept(route):
            url = route.request.url
            if url == endpoint:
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
        send = page.locator('#send-request')
        expect(send).to_have_text('Send consultation request')
        page.fill('#name', 'Test User')
        page.fill('#email', 'test@example.com')
        website = 'https://example.com/' if width == 375 else ''
        page.fill('#website', website)
        for field, value in [('email', 'wrong'), ('website', 'ftp://example.com'),
                             ('name', '   '), ('message', '   ')]:
            selector = '#' + field
            old = page.input_value(selector)
            page.fill(selector, value)
            send.click()
            assert page.locator('#contact-form :invalid').count() and not calls
            page.fill(selector, old)
        page.context.grant_permissions(['clipboard-read', 'clipboard-write'])
        page.click('#copy-brief')
        expect(page.locator('#contact-status')).to_have_text('Brief copied to clipboard.')
        assert estimate in page.evaluate('navigator.clipboard.readText()')
        with page.expect_download() as download:
            page.click('#download-brief')
        assert estimate in download.value.path().read_text()
        assert not calls
        for count, result in enumerate([None, (429, True), (200, False), (200, True)], 1):
            send.evaluate('(b)=>{b.click(); b.click()}')
            expect(send).to_be_disabled()
            page.wait_for_timeout(200)
            assert len(calls) == count
            route = calls[-1]
            assert sorted(payload(route.request)) == sorted([
                ('name', 'Test User'), ('email', 'test@example.com'),
                ('website', website), ('message', estimate)
            ])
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
        print(width, endpoint, 'intercepted and verified')
        page.close()
