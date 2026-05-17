"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { Article } from "@/types";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "articles.json");

import { fetchDataFromCloud } from "@/lib/sync";

export async function getArticles(): Promise<Article[]> {
    // 優先從 Supabase 讀取
    const cloudData = await fetchDataFromCloud("articles");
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

import { pushDataToCloud } from "@/lib/sync";

export async function saveArticle(article: Article): Promise<void> {
    const articles = await getArticles();
    const index = articles.findIndex((a) => a.id === article.id);

    if (index !== -1) {
        articles[index] = article;
    } else {
        articles.push(article);
    }

    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(articles, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    await pushDataToCloud("articles", articles);
    revalidatePath("/", "layout");
}

export async function deleteArticle(id: string): Promise<void> {
    const articles = await getArticles();
    const newArticles = articles.filter((a) => a.id !== id);
    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(newArticles, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    await pushDataToCloud("articles", newArticles);
    revalidatePath("/", "layout");
}
