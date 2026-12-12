import type { PaymentMethod } from "@/lib/payments/packages";
import type {
  Episode,
  EpisodeSummary,
  SeriesSummary,
} from "@/lib/webtoon/types";

export interface SeriesListResponse {
  items: SeriesSummary[];
  total: number;
}

export interface SeriesDetailResponse {
  series: SeriesSummary;
  episodes: EpisodeSummary[];
}

export interface EpisodeNeighborsResponse {
  prev: EpisodeSummary | null;
  next: EpisodeSummary | null;
}

export interface EpisodeDetailResponse {
  episode: Episode;
  series: SeriesSummary | null;
  neighbors: EpisodeNeighborsResponse;
}

export interface UnlockResponse {
  episodeId: string;
  cost: number;
  unlockedAt: string;
}

export interface ChargeReceipt {
  id: string;
  packageId: string;
  coins: number;
  bonus: number;
  totalCoins: number;
  amount: number;
  method: PaymentMethod;
  paidAt: string;
}

export interface ChargeResponse {
  receipt: ChargeReceipt;
}
