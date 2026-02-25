import { Request, Response } from "express";
import { createEpisodeService, listEpisodesByPodcastService } from "../services/episode.service";

export async function createEpisode(req: Request, res: Response) {
  try {
    const episode = await createEpisodeService(req.body);
    return res.status(201).json(episode);
  } catch (error) {
    return res.status(400).json({ error: "Erro ao criar episódio" });
  }
}

export async function listEpisodesByPodcast(req: Request, res: Response) {
  try {
    const podcastId = Number(req.params.id);

    const episodes = await listEpisodesByPodcastService(podcastId);

    return res.status(200).json(episodes);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao listar episódios" });
  }
}
