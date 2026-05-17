"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { TrackRecord } from "@/types";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "records.json");

import { fetchDataFromCloud } from "@/lib/sync";

export async function getRecords(): Promise<TrackRecord[]> {
    // 優先從 Supabase 讀取
    const cloudData = await fetchDataFromCloud("records");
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

export async function saveRecord(record: TrackRecord): Promise<void> {
    const records = await getRecords();
    const index = records.findIndex((r) => r.id === record.id);

    if (index !== -1) {
        records[index] = record;
    } else {
        records.push(record);
    }

    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(records, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    await pushDataToCloud("records", records);
    revalidatePath("/", "layout");
}

export async function deleteRecord(id: string): Promise<void> {
    const records = await getRecords();
    const newRecords = records.filter((r) => r.id !== id);
    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(newRecords, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    await pushDataToCloud("records", newRecords);
    revalidatePath("/", "layout");
}
