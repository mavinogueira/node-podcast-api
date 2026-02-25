import { Router } from "express";
import { createPodcast, listPodcasts } from "../controllers/podcast.controller";
import { createEpisode, listEpisodesByPodcast } from "../controllers/episode.controller";

const router = Router();

router.post("/podcasts", createPodcast);
router.get("/podcasts", listPodcasts);

router.post("/episodes", createEpisode);
router.get("/podcasts/:id/episodes", listEpisodesByPodcast);

export default router;
