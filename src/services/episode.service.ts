import prisma from "../config/prisma";

interface CreateEpisodeDTO {
  title: string;
  description: string;
  audioUrl: string;
  podcastId: number;
}

export async function createEpisodeService(data: CreateEpisodeDTO) {
  return prisma.episode.create({
    data
  });
}

export async function listEpisodesByPodcastService(podcastId: number) {
  return prisma.episode.findMany({
    where: {
      podcastId
    },
    orderBy: {
      createdAt: "desc"
    }
  });
}
