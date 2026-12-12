import type { Episode } from "../types";

export const afterworkDungeonEpisodes: Episode[] = [
  {
    id: "afterwork-dungeon-1",
    seriesId: "afterwork-dungeon",
    number: 1,
    title: { ko: "야근은 던전에서도", en: "Overtime Follows You", ja: "残業はダンジョンでも" },
    isFree: true,
    coinCost: 0,
    publishedAt: "2026-11-21",
    panels: [
      {
        id: "ad1-p1",
        aspect: "square",
        scene: { kind: "office-night", figure: "hero" },
        narration: [
          {
            id: "ad1-n1",
            text: "금요일 밤 11시 47분.\n배포는 아직 끝나지 않았다.",
          },
        ],
      },
      {
        id: "ad1-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "calm" },
        bubbles: [
          {
            id: "ad1-b1",
            text: "이번엔 진짜 마지막 커밋이다.",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "ad1-p3",
        aspect: "strip",
        scene: { kind: "dungeon-gate", figure: "hero" },
        narration: [{ id: "ad1-n2", text: "그리고 그는, 또 떨어졌다." }],
      },
      {
        id: "ad1-p4",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "surprised" },
        bubbles: [
          {
            id: "ad1-b2",
            text: "…왜 또 여기야?",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
            variant: "shout",
          },
        ],
      },
      {
        id: "ad1-p5",
        aspect: "square",
        scene: { kind: "action-slash", figure: "hero" },
        narration: [
          {
            id: "ad1-n3",
            text: "1층 몬스터는 늘 같은 인사말을 한다.",
          },
        ],
        bubbles: [
          {
            id: "ad1-b3",
            text: "또 왔네, 개발자.",
            x: 18,
            y: 20,
            placement: "left",
            tail: "left",
            variant: "shout",
          },
        ],
      },
      {
        id: "ad1-p6",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "determined" },
        bubbles: [
          {
            id: "ad1-b4",
            text: "오늘은 야근 안 해. 진짜로.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "ad1-p7",
        aspect: "wide",
        scene: { kind: "portal-glow", figure: "hero" },
        narration: [
          {
            id: "ad1-n4",
            text: "그의 야근은, 아직 끝나지 않았다.",
          },
        ],
      },
    ],
  },
  {
    id: "afterwork-dungeon-2",
    seriesId: "afterwork-dungeon",
    number: 2,
    title: { ko: "1층의 규칙", en: "The First Floor Rule", ja: "1階のルール" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-11-28",
    panels: [
      {
        id: "ad2-p1",
        aspect: "wide",
        scene: { kind: "dungeon-gate", figure: "hero" },
        narration: [
          {
            id: "ad2-n1",
            text: "던전 1층의 규칙은 단 하나.\n출구는 첫 커밋보다 멀다.",
          },
        ],
      },
      {
        id: "ad2-p2",
        aspect: "square",
        scene: { kind: "action-slash", figure: "hero" },
        bubbles: [
          {
            id: "ad2-b1",
            text: "일단… 때리고 생각하자.",
            x: 50,
            y: 78,
            placement: "center",
            tail: "none",
          },
        ],
      },
      {
        id: "ad2-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "determined" },
        bubbles: [
          {
            id: "ad2-b2",
            text: "어차피 코드도 그렇게 짰고.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
            variant: "whisper",
          },
        ],
      },
      {
        id: "ad2-p4",
        aspect: "square",
        scene: { kind: "city-night", figures: "none" },
        narration: [
          {
            id: "ad2-n2",
            text: "두 시간 뒤,\n그는 막차를 놓쳤다.",
          },
        ],
      },
      {
        id: "ad2-p5",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "sad" },
        bubbles: [
          {
            id: "ad2-b3",
            text: "…이게 맞나.",
            x: 50,
            y: 14,
            placement: "left",
            tail: "left",
            variant: "thought",
          },
        ],
      },
      {
        id: "ad2-p6",
        aspect: "wide",
        scene: { kind: "dawn-road", figures: "hero" },
        narration: [
          {
            id: "ad2-n3",
            text: "그래도 출근은 한다.\n그게 개발자니까.",
          },
        ],
      },
    ],
  },
  {
    id: "afterwork-dungeon-3",
    seriesId: "afterwork-dungeon",
    number: 3,
    title: { ko: "핫픽스", en: "Hotfix", ja: "ホットフィックス" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-12-05",
    panels: [
      {
        id: "ad3-p1",
        aspect: "square",
        scene: { kind: "office-night", figure: "hero" },
        narration: [{ id: "ad3-n1", text: "토요일 오전. 장애 알림이 울렸다." }],
      },
      {
        id: "ad3-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "surprised" },
        bubbles: [
          {
            id: "ad3-b1",
            text: "핫픽스… 지금?",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
            variant: "shout",
          },
        ],
      },
      {
        id: "ad3-p3",
        aspect: "square",
        scene: { kind: "dungeon-gate", figure: "hero" },
        bubbles: [
          {
            id: "ad3-b2",
            text: "던전에서도 배포는 된다고?",
            x: 50,
            y: 18,
            placement: "center",
            tail: "none",
            variant: "thought",
          },
        ],
      },
      {
        id: "ad3-p4",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "determined" },
        bubbles: [
          {
            id: "ad3-b3",
            text: "좋아. 이번엔 롤백 안 해.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "ad3-p5",
        aspect: "wide",
        scene: { kind: "action-slash", figure: "hero" },
        narration: [
          {
            id: "ad3-n2",
            text: "그는 1층을 통과했다.\n사상 처음으로.",
          },
        ],
      },
      {
        id: "ad3-p6",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "smile" },
        bubbles: [
          {
            id: "ad3-b4",
            text: "이 정도면… 칼퇴각인데.",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
    ],
  },
  {
    id: "afterwork-dungeon-4",
    seriesId: "afterwork-dungeon",
    number: 4,
    title: { ko: "퇴근", en: "Clock Out", ja: "退勤" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-12-12",
    isNew: true,
    panels: [
      {
        id: "ad4-p1",
        aspect: "wide",
        scene: { kind: "portal-glow", figure: "hero" },
        narration: [
          {
            id: "ad4-n1",
            text: "그날 밤,\n던전은 그를 보내주었다.",
          },
        ],
      },
      {
        id: "ad4-p2",
        aspect: "square",
        scene: { kind: "office-night", figure: "hero" },
        narration: [
          {
            id: "ad4-n2",
            text: "사무실 시계는\n새벽 두 시를 가리켰다.",
          },
        ],
      },
      {
        id: "ad4-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "calm" },
        bubbles: [
          {
            id: "ad4-b1",
            text: "…역시.",
            x: 50,
            y: 14,
            placement: "right",
            tail: "right",
            variant: "whisper",
          },
        ],
      },
      {
        id: "ad4-p4",
        aspect: "tall",
        scene: { kind: "closeup", character: "jun", expression: "smile" },
        bubbles: [
          {
            id: "ad4-b2",
            text: "내일도, 1층에서 보자.",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "ad4-p5",
        aspect: "wide",
        scene: { kind: "night-sky", figures: "none" },
        narration: [
          {
            id: "ad4-n3",
            text: "퇴근은 짧고, 던전은 길다.",
          },
        ],
      },
    ],
  },
];
