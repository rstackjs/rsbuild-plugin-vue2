import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@rstest/playwright';
import { createRsbuild, loadConfig } from '@rsbuild/core';

const __dirname = dirname(fileURLToPath(import.meta.url));

test('should import a Vue SFC as both a component and raw text', async ({
  page,
}) => {
  const rsbuild = await createRsbuild({
    cwd: __dirname,
    rsbuildConfig: (await loadConfig({ cwd: __dirname })).content,
  });

  await rsbuild.build();
  const { server, urls } = await rsbuild.preview();

  try {
    await page.goto(urls[0]);
    await expect(page.locator('#message')).toHaveText('Hello Vue');
    expect(await page.evaluate('window.raw')).toBe(
      readFileSync(join(__dirname, 'src/App.vue'), 'utf8'),
    );
  } finally {
    await server.close();
  }
});
