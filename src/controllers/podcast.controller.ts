import { Request, Response } from "express";
import { createPodcastService } from "../services/podcast.service";
import { listPodcastsService } from "../services/podcast.service";

export async function createPodcast(req: Request, res: Response) {
  try {
    const podcast = await createPodcastService(req.body);
    return res.status(201).json(podcast);
  } catch (error) {
    return res.status(400).json({ error: "Erro ao criar podcast" });
  }
}

export async function listPodcasts(req: Request, res: Response) {
  try {
    const podcasts = await listPodcastsService();
    return res.status(200).json(podcasts);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao listar podcasts" });
  }
}
