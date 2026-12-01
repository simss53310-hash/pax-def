import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/docs/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials", "@storybook/addon-a11y"],
  framework: { name: "@storybook/react-vite", options: {} },
  docs: { defaultName: "Docs" },
  // GitHub Pages(https://<user>.github.io/<repo>/)에서 상대경로로 동작하도록
  viteFinal: async (cfg) => ({ ...cfg, base: "./" }),
};
export default config;
