"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { CaseStudy } from "@/types";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "cases.json");

import { fetchDataFromCloud } from "@/lib/sync";

export async function getCases(): Promise<CaseStudy[]> {
    // 優先從 Supabase 讀取
    const cloudData = await fetchDataFromCloud("cases");
    if (cloudData && Array.isArray(cloudData)) {
        return cloudData;
    }

    // 備援：讀取本地檔案
    try {
        const content = await fs.readFile(DATA_FILE_PATH, "utf-8");
        return JSON.parse(content);
    } catch (error) {
        return [];
    }
}

import { pushDataToCloud } from "@/lib/sync";

export async function saveCase(caseStudy: CaseStudy): Promise<void> {
    const cases = await getCases();
    const index = cases.findIndex((c) => c.id === caseStudy.id);

    if (index !== -1) {
        cases[index] = caseStudy;
    } else {
        cases.push(caseStudy);
    }

    // Save to local file (as backup/dev)
    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(cases, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    
    // Sync to Supabase
    await pushDataToCloud("cases", cases);
    
    revalidatePath("/", "layout");
}

export async function deleteCase(id: string): Promise<void> {
    const cases = await getCases();
    const newCases = cases.filter((c) => c.id !== id);
    
    // Save to local
    try {
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(newCases, null, 2));
    } catch (error) {
        console.warn("Failed to write to local filesystem (expected in read-only environment like Vercel):", error);
    }
    
    // Sync to Supabase
    await pushDataToCloud("cases", newCases);
    
    revalidatePath("/", "layout");
}
