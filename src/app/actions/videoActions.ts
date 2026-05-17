"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { Video } from "@/types";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "videos.json");

import { fetchDataFromCloud, pushDataToCloud } from "@/lib/sync";

export async function getVideos(): Promise<Video[]> {
    // 優先從 Supabase 讀取
    const cloudData = await fetchDataFromCloud("videos");
    if (cloudData && Array.isArray(cloudData)) {
        return cloudData;
    }

    try {
        const content = await fs.readFile(DATA_FILE_PATH, "utf-8");
        return JSON.parse(content);
    } catch (error) {
        return [];
    }
}

export async function saveVideo(video: Video): Promise<void> {
    const videos = await getVideos();
    const index = videos.findIndex((v) => v.id === video.id);

    if (index !== -1) {
        videos[index] = video;
    } else {
        videos.push(video);
    }

    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(videos, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    await pushDataToCloud("videos", videos);
    revalidatePath("/", "layout");
}

export async function deleteVideo(id: string): Promise<void> {
    const videos = await getVideos();
    const newVideos = videos.filter((v) => v.id !== id);
    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(newVideos, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    await pushDataToCloud("videos", newVideos);
    revalidatePath("/", "layout");
}

export async function toggleVideoVisibility(id: string): Promise<void> {
    const videos = await getVideos();
    const video = videos.find((v) => v.id === id);
    if (video) {
        video.isVisible = !video.isVisible;
        try {
            await fs.writeFile(DATA_FILE_PATH, JSON.stringify(videos, null, 2));
        } catch (error) {
            console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
        }
        revalidatePath("/", "layout");
    }
}
