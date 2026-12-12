import type { Episode } from "../types";

export const dawnContractEpisodes: Episode[] = [
  {
    id: "dawn-contract-1",
    seriesId: "dawn-contract",
    number: 1,
    title: { ko: "계약의 마지막 밤", en: "The Last Night", ja: "契約の最後の夜" },
    isFree: true,
    coinCost: 0,
    publishedAt: "2026-11-13",
    panels: [
      {
        id: "dc1-p1",
        aspect: "wide",
        scene: { kind: "night-sky", figures: "none" },
        narration: [
          { id: "dc1-n1", text: "서울, 새벽 네 시.\n계약이 끝나는 시간." },
        ],
      },
      {
        id: "dc1-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "surprised" },
        bubbles: [
          {
            id: "dc1-b1",
            text: "…지금, 뭐라고 하셨어요?",
            x: 52,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "dc1-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "calm" },
        bubbles: [
          {
            id: "dc1-b2",
            text: "오늘로 계약은 끝났어. 서로의 기억에서 지워지면, 그걸로.",
            x: 48,
            y: 10,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "dc1-p4",
        aspect: "square",
        scene: { kind: "rooftop-dusk", figures: "both" },
        bubbles: [
          {
            id: "dc1-b3",
            text: "그럼 오늘 밤이 마지막이네요.",
            x: 14,
            y: 66,
            placement: "left",
            tail: "left",
            variant: "whisper",
          },
        ],
      },
      {
        id: "dc1-p5",
        aspect: "wide",
        scene: { kind: "night-sky", figures: "both" },
        narration: [
          {
            id: "dc1-n2",
            text: "우리는 서로의 이름을 지우기로 했다.\n계약서 세 번째 조항, 아주 작은 글씨로.",
          },
        ],
      },
      {
        id: "dc1-p6",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "sad" },
        bubbles: [
          {
            id: "dc1-b4",
            text: "한 번만… 이름을 불러도 될까요.",
            x: 54,
            y: 14,
            placement: "left",
            variant: "thought",
            tail: "none",
          },
        ],
      },
      {
        id: "dc1-p7",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "determined" },
        bubbles: [
          {
            id: "dc1-b5",
            text: "안 돼. 그 순간부터 다시 시작되니까.",
            x: 46,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "dc1-p8",
        aspect: "wide",
        scene: { kind: "dawn-road", figures: "none" },
        narration: [{ id: "dc1-n3", text: "그리고 새벽이 왔다." }],
        bubbles: [
          {
            id: "dc1-b6",
            text: "…서윤아.",
            x: 50,
            y: 78,
            placement: "center",
            variant: "whisper",
            tail: "none",
          },
        ],
      },
    ],
  },
  {
    id: "dawn-contract-2",
    seriesId: "dawn-contract",
    number: 2,
    title: { ko: "남겨진 영수증", en: "The Receipt Left Behind", ja: "残されたレシート" },
    isFree: true,
    coinCost: 0,
    publishedAt: "2026-11-20",
    panels: [
      {
        id: "dc2-p1",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "calm" },
        narration: [
          {
            id: "dc2-n1",
            text: "다음 날 아침,\n나는 어제의 이름을 기억하지 못했다.",
            corner: "top-right",
          },
        ],
      },
      {
        id: "dc2-p2",
        aspect: "square",
        scene: { kind: "reading-room", figure: "none" },
        bubbles: [
          {
            id: "dc2-b1",
            text: "이상하다. 어제 분명히… 뭔가 있었는데.",
            x: 50,
            y: 16,
            placement: "center",
            variant: "thought",
            tail: "none",
          },
        ],
      },
      {
        id: "dc2-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "surprised" },
        bubbles: [
          {
            id: "dc2-b2",
            text: "…이 영수증은 뭐지?",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "dc2-p4",
        aspect: "square",
        scene: { kind: "rain-window", figure: "none" },
        narration: [
          {
            id: "dc2-n2",
            text: "카페 영수증. 두 잔.\n그리고 낯선 이름, 한 도현.",
          },
        ],
      },
      {
        id: "dc2-p5",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "calm" },
        bubbles: [
          {
            id: "dc2-b3",
            text: "기억나지 않아도 괜찮아.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
            variant: "whisper",
          },
        ],
      },
      {
        id: "dc2-p6",
        aspect: "square",
        scene: { kind: "city-night", figures: "both" },
        narration: [
          {
            id: "dc2-n3",
            text: "그가 서 있었다.\n내 이름을 아는 얼굴로.",
          },
        ],
      },
      {
        id: "dc2-p7",
        aspect: "wide",
        scene: { kind: "rooftop-dusk", figures: "both" },
        bubbles: [
          {
            id: "dc2-b4",
            text: "저… 저희, 아는 사이였나요?",
            x: 50,
            y: 74,
            placement: "center",
            tail: "none",
          },
        ],
        narration: [{ id: "dc2-n4", text: "그는 대답 대신, 웃었다." }],
      },
    ],
  },
  {
    id: "dawn-contract-3",
    seriesId: "dawn-contract",
    number: 3,
    title: { ko: "세 번째 조항", en: "The Third Clause", ja: "第三条項" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-11-27",
    panels: [
      {
        id: "dc3-p1",
        aspect: "wide",
        scene: { kind: "night-sky", figures: "both" },
        narration: [
          {
            id: "dc3-n1",
            text: "계약서 세 번째 조항은,\n아무도 끝까지 읽지 않았다.",
          },
        ],
      },
      {
        id: "dc3-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "determined" },
        bubbles: [
          {
            id: "dc3-b1",
            text: "지우면, 다시 시작할 수 있어.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "dc3-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "sad" },
        bubbles: [
          {
            id: "dc3-b2",
            text: "그게… 저한테 무슨 소용이죠?",
            x: 50,
            y: 14,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "dc3-p4",
        aspect: "square",
        scene: { kind: "office-night", figure: "heroine" },
        narration: [
          {
            id: "dc3-n2",
            text: "그날 밤, 나는 계약서를\n처음부터 다시 읽었다.",
          },
        ],
      },
      {
        id: "dc3-p5",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "surprised" },
        bubbles: [
          {
            id: "dc3-b3",
            text: "세 번째 조항… '잊은 자가 먼저 떠올리면, 계약은 무효'?",
            x: 50,
            y: 10,
            placement: "left",
            tail: "left",
            variant: "shout",
          },
        ],
      },
      {
        id: "dc3-p6",
        aspect: "wide",
        scene: { kind: "dawn-road", figures: "none" },
        narration: [
          {
            id: "dc3-n3",
            text: "새벽 네 시.\n나는 그 이름을 떠올렸다.",
          },
        ],
      },
    ],
  },
  {
    id: "dawn-contract-4",
    seriesId: "dawn-contract",
    number: 4,
    title: { ko: "이름을 부르는 법", en: "How to Call a Name", ja: "名前の呼び方" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-12-04",
    panels: [
      {
        id: "dc4-p1",
        aspect: "square",
        scene: { kind: "rooftop-dusk", figures: "both" },
        bubbles: [
          {
            id: "dc4-b1",
            text: "한 도현.",
            x: 50,
            y: 70,
            placement: "center",
            tail: "none",
            variant: "shout",
          },
        ],
      },
      {
        id: "dc4-p2",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "surprised" },
        bubbles: [
          {
            id: "dc4-b2",
            text: "…뭐라고?",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "dc4-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "smile" },
        bubbles: [
          {
            id: "dc4-b3",
            text: "이름 불렀어요. 계약, 무효죠?",
            x: 50,
            y: 12,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "dc4-p4",
        aspect: "wide",
        scene: { kind: "city-night", figures: "both" },
        narration: [
          {
            id: "dc4-n1",
            text: "그가 웃었다.\n계약이 끝난 뒤 처음으로.",
          },
        ],
      },
      {
        id: "dc4-p5",
        aspect: "square",
        scene: { kind: "night-sky", figures: "both" },
        bubbles: [
          {
            id: "dc4-b4",
            text: "그럼 이번엔, 내가 먼저 부를게.",
            x: 50,
            y: 74,
            placement: "center",
            tail: "none",
            variant: "whisper",
          },
        ],
      },
      {
        id: "dc4-p6",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "smile" },
        narration: [
          {
            id: "dc4-n2",
            text: "서윤아.",
            corner: "bottom-right",
          },
        ],
      },
    ],
  },
  {
    id: "dawn-contract-5",
    seriesId: "dawn-contract",
    number: 5,
    title: { ko: "새벽의 계약", en: "The Dawn Contract", ja: "夜明けの契約" },
    isFree: false,
    coinCost: 3,
    publishedAt: "2026-12-11",
    isNew: true,
    panels: [
      {
        id: "dc5-p1",
        aspect: "wide",
        scene: { kind: "dawn-road", figures: "both" },
        narration: [
          {
            id: "dc5-n1",
            text: "새벽 다섯 시.\n우리는 다시 계약을 썼다.",
          },
        ],
      },
      {
        id: "dc5-p2",
        aspect: "square",
        scene: { kind: "reading-room", figure: "heroine" },
        bubbles: [
          {
            id: "dc5-b1",
            text: "이번엔 조항이 몇 개예요?",
            x: 50,
            y: 16,
            placement: "center",
            tail: "none",
          },
        ],
      },
      {
        id: "dc5-p3",
        aspect: "tall",
        scene: { kind: "closeup", character: "dohyun", expression: "blush" },
        bubbles: [
          {
            id: "dc5-b2",
            text: "세 개. 첫째, 기억은 지우지 않는다.",
            x: 50,
            y: 12,
            placement: "right",
            tail: "right",
          },
        ],
      },
      {
        id: "dc5-p4",
        aspect: "tall",
        scene: { kind: "closeup", character: "seo", expression: "blush" },
        bubbles: [
          {
            id: "dc5-b3",
            text: "둘째는요?",
            x: 50,
            y: 14,
            placement: "left",
            tail: "left",
          },
        ],
      },
      {
        id: "dc5-p5",
        aspect: "wide",
        scene: { kind: "night-sky", figures: "both" },
        narration: [
          {
            id: "dc5-n2",
            text: "둘째, 매주 목요일.\n셋째는 아직 비어 있다.",
          },
        ],
        bubbles: [
          {
            id: "dc5-b4",
            text: "셋째는… 나중에 정해요.",
            x: 50,
            y: 78,
            placement: "center",
            tail: "none",
            variant: "whisper",
          },
        ],
      },
    ],
  },
];
