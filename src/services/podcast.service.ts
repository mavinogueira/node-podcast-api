import prisma from "../config/prisma";

interface CreatePodcastDTO {
    title: string;
    description: string;
    author: string;
}

export async function createPodcastService(data: CreatePodcastDTO) {
    return prisma.podcast.create({
        data
    });
}

export async function listPodcastsService() {
    return prisma.podcast.findMany({
        orderBy: {
            createdAt: "desc"
        }
    });
}
