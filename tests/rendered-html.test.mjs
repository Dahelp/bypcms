import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;
async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(path, "http://localhost/"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function publicPage(path) {
  const response = await render(path);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.doesNotMatch(html, developmentPreviewMeta);
  assert.doesNotMatch(html, /sites-skeleton-shell|Your site is taking shape/);
  if (path.startsWith('/en/')) assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]*>/g, ''), /[А-Яа-яЁё]/);
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

for (const [prefix, headline, example, price] of [
  ["/", "У каждого сайта", "Проектирование домов", "Смета"],
  ["/en/", "Every site has", "House design", "Estimate"],
]) {
  test("renders the editable example and quote before hydration at " + prefix, async () => {
    const html = await publicPage(prefix);
    assert.ok(html.includes(headline));
    assert.ok(html.includes(example));
    assert.ok(html.includes(price));
    assert.match(html, /id="sample-copy"/);
    assert.match(html, /id="clock"/);
    assert.match(html, /id="builder"/);
    assert.match(html, /id="products"/);
    for (const edition of ["Business", "Commerce", "Content"]) {
      assert.ok(html.includes(edition));
    }
    assert.ok(html.includes(prefix + "order/?edition=Business"));
    assert.ok(html.includes("https://demo.bypcms.ru/"));
    assert.doesNotMatch(html, /[↗→↑]/);
  });

  test("links the example to the isolated demo at " + prefix, async () => {
    const html = await publicPage(prefix + "modules/forms/");
    assert.ok(html.replaceAll("&amp;", "&").includes("https://demo.bypcms.ru/?edition=business&section=leads&sample=house"));
    assert.ok(html.includes("edition=Business#builder"));
  });
}
