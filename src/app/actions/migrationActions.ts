"use server";

import fs from "fs/promises";
import path from "path";
import { pushDataToCloud } from "@/lib/sync";

export async function migrateLocalDataToCloud() {
    const dataFiles = [
        { key: "cases", fileName: "cases.json" },
        { key: "records", fileName: "records.json" },
        { key: "articles", fileName: "articles.json" },
        { key: "videos", fileName: "videos.json" },
    ];

    const results = [];

    for (const file of dataFiles) {
        try {
            const filePath = path.join(process.cwd(), "src", "data", file.fileName);
            const content = await fs.readFile(filePath, "utf-8");
            const jsonData = JSON.parse(content);

            console.log(`Migrating ${file.key}...`);
            const res = await pushDataToCloud(file.key, jsonData);
            
            results.push({
                key: file.key,
                success: res?.success || false,
                count: Array.isArray(jsonData) ? jsonData.length : 1
            });
        } catch (error: any) {
            console.error(`Failed to migrate ${file.key}:`, error);
            results.push({
                key: file.key,
                success: false,
                error: error.message
            });
        }
    }

    return results;
}
