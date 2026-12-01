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
          "Getting Started", ["Introduction", "Installation", "Contributing"],
          "Foundations", ["Colors", "Rainbow Color", "Semantic Colors", "Color Contrast", "Typography", "Layout", "Iconography", "Graphic", "Character"],
          "Components", ["Icon", "Graphic", "Buttons", "Selection", "Inputs", "Data Display", "Navigation", "Feedback", "Overlay"],
          "UX Guidelines", ["Confirmation", "Delete", "Selection", "Feedback", "Modal", "Navigation", "Share"],
          "Case Studies",
        ],
      },
    },
  },
  globalTypes: {
    theme: {
      description: "Color mode",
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
    (Story, ctx) => (
      <div data-theme={ctx.globals.theme ?? "light"} style={{ padding: 24, borderRadius: 8 }}>
        <Story />
      </div>
    ),
  ],
};
export default preview;
