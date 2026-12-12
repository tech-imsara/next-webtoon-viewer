import { afterworkDungeonEpisodes } from "./episodes/afterwork-dungeon";
import { dawnContractEpisodes } from "./episodes/dawn-contract";
import { summerAfterimageEpisodes } from "./episodes/summer-afterimage";
import { seriesList } from "./series";
import type {
  Episode,
  EpisodeSummary,
  Series,
  SeriesSummary,
} from "./types";

export const episodes: Episode[] = [
  ...dawnContractEpisodes,
  ...afterworkDungeonEpisodes,
  ...summerAfterimageEpisodes,
].sort((a, b) => (a.seriesId === b.seriesId ? a.number - b.number : a.seriesId.localeCompare(b.seriesId)));

export function getSeriesBySlug(slug: string): Series | undefined {
  return seriesList.find((series) => series.slug === slug);
}

export function getSeriesById(id: string): Series | undefined {
  return seriesList.find((series) => series.id === id);
}

export function getSeriesEpisodes(seriesId: string): Episode[] {
  return episodes
    .filter((episode) => episode.seriesId === seriesId)
    .sort((a, b) => a.number - b.number);
}

export function getEpisodeById(id: string): Episode | undefined {
  return episodes.find((episode) => episode.id === id);
}

export function getEpisodeByNumber(
  seriesId: string,
  number: number,
): Episode | undefined {
  return episodes.find(
    (episode) => episode.seriesId === seriesId && episode.number === number,
  );
}

export function toEpisodeSummary(episode: Episode): EpisodeSummary {
  return {
    id: episode.id,
    seriesId: episode.seriesId,
    number: episode.number,
    title: episode.title,
    isFree: episode.isFree,
    coinCost: episode.coinCost,
    publishedAt: episode.publishedAt,
    isNew: episode.isNew,
    panelCount: episode.panels.length,
  };
}

export function getEpisodeSummaries(seriesId: string): EpisodeSummary[] {
  return getSeriesEpisodes(seriesId).map(toEpisodeSummary);
}

export function toSeriesSummary(series: Series): SeriesSummary {
  const seriesEpisodes = getSeriesEpisodes(series.id);
  const latest = seriesEpisodes.at(-1);
  return {
    ...series,
    episodeCount: seriesEpisodes.length,
    latestEpisode: latest?.number ?? 0,
    freeEpisodeCount: seriesEpisodes.filter((episode) => episode.isFree).length,
  };
}

export function getSeriesSummaries(): SeriesSummary[] {
  return seriesList.map(toSeriesSummary);
}

export interface EpisodeNeighbors {
  prev: EpisodeSummary | null;
  next: EpisodeSummary | null;
}

export function getEpisodeNeighbors(
  seriesId: string,
  number: number,
): EpisodeNeighbors {
  const list = getEpisodeSummaries(seriesId);
  return {
    prev: list.find((episode) => episode.number === number - 1) ?? null,
    next: list.find((episode) => episode.number === number + 1) ?? null,
  };
}
