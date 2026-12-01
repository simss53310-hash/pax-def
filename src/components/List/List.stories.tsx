import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { List, ListHeader, ListItem } from "./List";
import { Profile } from "../Profile/Profile";
import { Badge } from "../Badge/Badge";
import { Icon } from "../Icon/Icon";
import { TextButton } from "../TextButton/TextButton";
import { Switch } from "../Switch/Switch";

const img = (n: number) => `https://i.pravatar.cc/160?img=${n}`;
const meta = {
  title: "Components/Data Display/List",
  component: List,
  tags: ["autodocs"],
  decorators: [(S) => <div style={{ width: 375, margin: -24 }}><S /></div>],
  parameters: { docs: { description: { component: "텍스트 또는 텍스트+이미지를 세로로 이어 보여줍니다. 섹션 맨 위에는 List Header를 둡니다." } } },
} satisfies Meta<typeof List>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FriendList: Story = {
  render: () => (
    <div>
      <ListHeader title="친구" count={128} action={<TextButton tone="gray" size="small" trailingIcon={<Icon name="chevron-right" size={14} />}>전체보기</TextButton>} />
      <List>
        <ListItem leading={<Profile name="Brown" src={img(12)} />} title="Brown" description="오늘도 좋은 하루" onClick={fn()} />
        <ListItem leading={<Profile name="Cony" src={img(5)} online />} title="Cony" description="여행 중" onClick={fn()} />
        <ListItem leading={<Profile name="Sally" src={img(32)} />} title="Sally" onClick={fn()} />
      </List>
    </div>
  ),
};

export const ChatList: Story = {
  render: () => (
    <List>
      <ListItem size="large" leading={<Profile size="large" name="Brown" src={img(12)} />} title="Brown" description="내일 몇 시에 만날까?" trailing={<><span>오후 3:12</span><Badge count={2} /></>} onClick={fn()} />
      <ListItem size="large" leading={<Profile size="large" name="주말 등산 모임" src={[img(1), img(2), img(3), img(4)]} />} title="주말 등산 모임 (4)" description="사진을 보냈습니다." trailing={<><span>오전 11:40</span><Badge count={37} /></>} onClick={fn()} />
      <ListItem size="large" leading={<Profile size="large" name="James" src={img(15)} />} title="James" description="좋아요!" trailing={<span>어제</span>} onClick={fn()} />
    </List>
  ),
};

export const Settings: Story = {
  render: () => (
    <div>
      <ListHeader title="알림" />
      <List divider>
        <ListItem title="메시지 알림" trailing={<Switch defaultChecked aria-label="메시지 알림" />} />
        <ListItem title="알림 미리보기" description="메시지 내용을 알림에 표시" trailing={<Switch aria-label="알림 미리보기" />} />
        <ListItem title="알림음" trailing={<span>기본</span>} onClick={fn()} />
      </List>
    </div>
  ),
};
