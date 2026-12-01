import type { Meta, StoryObj } from "@storybook/react";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "Components/Inputs/Search Bar",
  component: SearchBar,
  tags: ["autodocs"],
  args: { placeholder: "친구, 채팅, 서비스 검색" },
  decorators: [(S) => <div style={{ width: 343 }}><S /></div>],
} satisfies Meta<typeof SearchBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Cancelable: Story = { args: { cancelable: true } };
export const Navy: Story = {
  args: { tone: "navy" },
  decorators: [(S) => <div style={{ background: "var(--pd-navy-900)", padding: 12, borderRadius: 8 }}><S /></div>],
};
