import type { Episode } from "../types";

export const summerAfterimageEpisodes: Episode[] = [
  {
    id: "summer-afterimage-1",
    seriesId: "summer-afterimage",
    number: 1,
    title: { ko: "마지막 여름", en: "The Last Summer", ja: "最後の夏" },
    isFree: true,
    coinCost: 0,
    publishedAt: "2026-09-05",
    panels: [
      {
        id: "sa1-p1",
        aspect: "wide",
        scene: { kind: "beach-dusk", figures: "none" },
        narration: [
          {
            id: "sa1-n1",
            text: "폐교를 앞둔 바다 마을.\n여름은 늘 그보다 짧았다.",
          },
        ],
      },
      {
        id: "sa1-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "hae", expression: "calm" },
        bubbles: [
          {
            id: "sa1-b1",
            text: "너, 내일도 올 거지?",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "sa1-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "min", expression: "smile" },
        bubbles: [
          {
            id: "sa1-b2",
            text: "내일은… 아마 못 와.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "sa1-p4",
        aspect: "square",
        scene: { kind: "beach-dusk", figures: "both" },
        narration: [
          {
            id: "sa1-n2",
            text: "그는 매년 여름만 이 마을에 왔다.\n나는 매년 그 여름을 기다렸다.",
          },
        ],
      },
      {
        id: "sa1-p5",
        aspect: "tall",
        scene: { kind: "closeup", character: "hae", expression: "sad" },
        bubbles: [
          {
            id: "sa1-b3",
            text: "그럼, 올해가 마지막이네.",
            x: 50,
            y: 14,
            placement: "left",
            tail: "left",
            variant: "whisper",
          },
        ],
      },
      {
        id: "sa1-p6",
        aspect: "wide",
        scene: { kind: "beach-dusk", figures: "none" },
        narration: [{ id: "sa1-n3", text: "파도는 대답하지 않았다." }],
      },
    ],
  },
  {
    id: "summer-afterimage-2",
    seriesId: "summer-afterimage",
    number: 2,
    title: { ko: "유리병 편지", en: "Letters in a Bottle", ja: "瓶の中の手紙" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-09-12",
    panels: [
      {
        id: "sa2-p1",
        aspect: "square",
        scene: { kind: "reading-room", figure: "heroine" },
        narration: [
          {
            id: "sa2-n1",
            text: "그의 방에서\n유리병 하나를 찾았다.",
          },
        ],
      },
      {
        id: "sa2-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "hae", expression: "surprised" },
        bubbles: [
          {
            id: "sa2-b1",
            text: "편지… 열두 통?",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "sa2-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "min", expression: "calm" },
        bubbles: [
          {
            id: "sa2-b2",
            text: "한여름에만 열리게 해 뒀어.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "sa2-p4",
        aspect: "tall",
        scene: { kind: "closeup", character: "hae", expression: "blush" },
        bubbles: [
          {
            id: "sa2-b3",
            text: "왜 이런 걸… 숨겼어?",
            x: 50,
            y: 14,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "sa2-p5",
        aspect: "wide",
        scene: { kind: "beach-dusk", figures: "both" },
        narration: [
          {
            id: "sa2-n2",
            text: "대답 대신, 그는 손을 내밀었다.",
          },
        ],
      },
    ],
  },
  {
    id: "summer-afterimage-3",
    seriesId: "summer-afterimage",
    number: 3,
    title: { ko: "잔상", en: "Afterimage", ja: "残像" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-09-19",
    panels: [
      {
        id: "sa3-p1",
        aspect: "wide",
        scene: { kind: "dawn-road", figures: "none" },
        narration: [
          {
            id: "sa3-n1",
            text: "그가 떠난 다음 날,\n바다는 조금 더 조용했다.",
          },
        ],
      },
      {
        id: "sa3-p2",
        aspect: "square",
        scene: { kind: "reading-room", figure: "none" },
        narration: [
          {
            id: "sa3-n2",
            text: "유리병에는 마지막 편지가 남아 있었다.",
          },
        ],
      },
      {
        id: "sa3-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "hae", expression: "sad" },
        bubbles: [
          {
            id: "sa3-b1",
            text: "…'내년에도, 같은 자리에서.'",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
            variant: "whisper",
          },
        ],
      },
      {
        id: "sa3-p4",
        aspect: "wide",
        scene: { kind: "beach-dusk", figures: "none" },
        narration: [
          {
            id: "sa3-n3",
            text: "폐교식 날,\n나는 그 자리에 서 있었다.",
          },
        ],
      },
      {
        id: "sa3-p5",
        aspect: "square",
        scene: { kind: "beach-dusk", figures: "hero" },
        narration: [{ id: "sa3-n4", text: "그리고 뒤에서, 익숙한 목소리." }],
        bubbles: [
          {
            id: "sa3-b2",
            text: "올해도 왔어.",
            x: 62,
            y: 72,
            placement: "right",
            tail: "right",
          },
        ],
      },
    ],
  },
];
