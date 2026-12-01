import type { Preview } from "@storybook/react";
import theme from "./theme";
import "../src/styles.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { matchers: { color: /(background|color)$/i } },
    docs: { theme },
    options: {
      storySort: {
        order: [
          "Getting Started",
          ["Introduction", "Installation", "Contributing"],
          "Foundations",
          ["Colors", "Typography", "Spacing & Radius", "Tokens"],
          "Components",
        ],
      },
    },
  },
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, ctx) => {
      const mode = ctx.globals.theme ?? "light";
      return (
        <div
          data-theme={mode}
          style={{ background: "var(--fd-color-bg)", color: "var(--fd-color-fg)", padding: 24, borderRadius: 8 }}
        >
          <Story />
        </div>
      );
    },
  ],
};
export default preview;
