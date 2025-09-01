import type { StorybookConfig } from '@storybook-vue/nuxt';

import { join, dirname } from "path"

/**
* This function is used to resolve the absolute path of a package.
* It is needed in projects that use Yarn PnP or are set up within a monorepo.
*/
function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')))
}
const config: StorybookConfig = {
  "stories": [
    '../app/**/*.mdx',
    "../app/**/*.stories.@(js|jsx|ts|tsx|mdx)",
  ],
  "addons": [
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
  ],
  "framework": {
    "name": getAbsolutePath('@storybook-vue/nuxt'),
    "options": {}
  }
};
export default config;