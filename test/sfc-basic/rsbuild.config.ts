import { defineConfig } from '@rsbuild/core';
import { pluginVue2 } from '@rsbuild/plugin-vue2';
import { getRandomPort } from '@rstackjs/test-utils';

export default defineConfig({
  plugins: [pluginVue2()],
  tools: {
    bundlerChain(chain, { CHAIN_ID }) {
      // Emulate the global ?raw rule on older Rsbuild versions.
      if (!chain.module.rules.has('raw')) {
        chain.module
          .rule('raw')
          .before(CHAIN_ID.RULE.VUE)
          .dependency(['esm', 'commonjs'])
          .resourceQuery(/^\?raw$/)
          .type('asset/source')
          .set('as', '[resource-path].text');
      }
    },
  },
  server: {
    port: await getRandomPort(),
  },
});
