import { useState } from "react";
import { TopNavigation } from "../../components/TopNavigation/TopNavigation";
import { BottomNavigation } from "../../components/BottomNavigation/BottomNavigation";
import { IconButton } from "../../components/IconButton/IconButton";
import { Icon } from "../../components/Icon/Icon";
import { SearchBar } from "../../components/SearchBar/SearchBar";
import { Profile } from "../../components/Profile/Profile";
import { List, ListHeader, ListItem } from "../../components/List/List";
import { Badge } from "../../components/Badge/Badge";
import { Banner } from "../../components/Banner/Banner";
import { Tabs } from "../../components/Tabs/Tabs";
import { Card } from "../../components/Card/Card";
import { TextButton } from "../../components/TextButton/TextButton";
import { CapsuleButton } from "../../components/CapsuleButton/CapsuleButton";

const img = (n: number) => `https://i.pravatar.cc/160?img=${n}`;
const scroll = { flex: 1, overflowY: "auto" as const, position: "relative" as const };

function Nav({ value }: { value: string }) {
  return (
    <BottomNavigation value={value} items={[
      { value: "home", label: "홈", icon: "home" },
      { value: "chats", label: "채팅", icon: "chat", badge: <Badge count={42} /> },
      { value: "voom", label: "VOOM", icon: "video" },
      { value: "news", label: "뉴스", icon: "news", badge: <Badge dot /> },
      { value: "wallet", label: "월렛", icon: "wallet" },
    ]} />
  );
}

export function HomeScreen() {
  return (
    <>
      <header style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 6px 8px 16px" }}>
        <Profile name="나" src={img(68)} size="small" />
        <span style={{ font: "var(--pd-heading2)", flex: 1, color: "var(--pd-color-primary-text)" }}>Pax</span>
        <IconButton aria-label="알림" icon={<Icon name="bell" />} />
        <IconButton aria-label="친구 추가" icon={<Icon name="person" />} />
        <IconButton aria-label="설정" icon={<Icon name="settings" />} />
      </header>
      <div style={scroll}>
        <div style={{ padding: "0 16px 12px" }}><SearchBar placeholder="검색" /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--pd-gutter-2col)", padding: "0 16px 16px" }}>
          <Card variant="filled" clickable image="https://picsum.photos/seed/home1/400/225" title="스티커샵" />
          <Card variant="filled" clickable image="https://picsum.photos/seed/home2/400/225" title="테마" />
        </div>
        <ListHeader title="즐겨찾기" count={2} action={<IconButton size="small" aria-label="펼치기" icon={<Icon name="chevron-down" size={18} />} />} />
        <List>
          <ListItem leading={<Profile name="Brown" src={img(12)} />} title="Brown" description="오늘도 좋은 하루" onClick={() => {}} />
          <ListItem leading={<Profile name="Cony" src={img(5)} />} title="Cony" description="여행 중" onClick={() => {}} />
        </List>
        <ListHeader title="친구" count={128} action={<TextButton tone="gray" size="small">전체보기</TextButton>} />
        <List>
          {["Sally", "James", "Moon", "Choco"].map((n, i) => (
            <ListItem key={n} leading={<Profile name={n} src={img(30 + i)} />} title={n} onClick={() => {}} />
          ))}
        </List>
      </div>
      <Nav value="home" />
    </>
  );
}

const chats = [
  { n: "Brown", src: img(12), msg: "내일 몇 시에 만날까?", t: "오후 3:12", c: 2 },
  { n: "주말 등산 모임 (4)", src: [img(1), img(2), img(3), img(4)], msg: "사진을 보냈습니다.", t: "오전 11:40", c: 37 },
  { n: "Cony", src: img(5), msg: "좋아요!", t: "오전 9:02", c: 0 },
  { n: "가족", src: [img(20), img(21), img(22)], msg: "저녁 같이 먹자", t: "어제", c: 3 },
  { n: "James", src: img(15), msg: "파일을 보냈습니다.", t: "어제", c: 0 },
  { n: "Sally", src: img(32), msg: "ㅋㅋㅋㅋ", t: "11월 28일", c: 0 },
];

export function ChatsScreen() {
  const [bannerOpen, setBannerOpen] = useState(true);
  return (
    <>
      <TopNavigation dismiss="none" align="start" title="채팅" actions={<>
        <IconButton aria-label="검색" icon={<Icon name="search" />} />
        <IconButton aria-label="새 채팅" icon={<Icon name="edit" />} />
        <IconButton aria-label="설정" icon={<Icon name="settings" />} />
      </>} />
      <Tabs items={[{ value: "all", label: "전체" }, { value: "friends", label: "친구" }, { value: "groups", label: "그룹" }, { value: "official", label: "공식 계정" }, { value: "open", label: "오픈채팅" }]} />
      <div style={scroll}>
        {bannerOpen && (
          <div style={{ padding: "12px 16px 4px" }}>
            <Banner thumbnail="https://picsum.photos/seed/bn/88/88" title="겨울 스티커 페스티벌" description="인기 스티커 최대 50% 할인" onClose={() => setBannerOpen(false)} />
          </div>
        )}
        <List>
          {chats.map((c) => (
            <ListItem key={c.n} size="large" leading={<Profile size="large" name={c.n} src={c.src} />} title={c.n} description={c.msg}
              trailing={<><span>{c.t}</span>{c.c > 0 && <Badge count={c.c} />}</>} onClick={() => {}} />
          ))}
        </List>
      </div>
      <Nav value="chats" />
    </>
  );
}

export function ChatRoomScreen() {
  const bubble = (mine: boolean, text: string) => (
    <div style={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start", gap: 8, padding: "4px 16px" }}>
      {!mine && <Profile name="Cony" src={img(5)} size="small" />}
      <span style={{ maxWidth: 220, padding: "8px 12px", borderRadius: 16, font: "var(--pd-body2)", background: mine ? "#8619F4" : "#fff", color: mine ? "#fff" : "#111" }}>{text}</span>
    </div>
  );
  return (
    <>
      <TopNavigation title="Cony" actions={<><IconButton aria-label="검색" icon={<Icon name="search" />} /><IconButton aria-label="메뉴" icon={<Icon name="more" />} /></>} />
      <div style={{ ...scroll, background: "#9BB7D4", paddingTop: 8 }}>
        {bubble(false, "내일 몇 시에 볼까?")}
        {bubble(true, "3시 어때?")}
        {bubble(false, "좋아! 역 앞에서 만나")}
        {bubble(false, "사진 보내줄게")}
        <div style={{ position: "sticky", bottom: 12, display: "flex", justifyContent: "center", marginTop: 24 }}>
          <CapsuleButton tone="white" icon={<Icon name="arrow-down" size={16} />}>새 메시지 2개</CapsuleButton>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "8px 8px 12px", background: "var(--pd-color-background)" }}>
        <IconButton aria-label="추가" icon={<Icon name="plus" />} />
        <div style={{ flex: 1 }}><SearchBar placeholder="메시지 입력" /></div>
        <IconButton aria-label="사진" icon={<Icon name="image" />} />
      </div>
    </>
  );
}
