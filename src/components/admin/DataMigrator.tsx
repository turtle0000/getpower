"use client";

import { useState } from "react";
import { CloudUpload, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { migrateLocalDataToCloud } from "@/app/actions/migrationActions";

export function DataMigrator() {
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any[] | null>(null);

    const handleMigrate = async () => {
        if (!confirm("確定要將本地 JSON 資料遷移到 Supabase 雲端嗎？這將覆蓋雲端現有的同名資料。")) return;
        
        setLoading(true);
        try {
            const res = await migrateLocalDataToCloud();
            setResults(res);
        } catch (error) {
            console.error("Migration failed:", error);
            alert("遷移失敗，請檢查控制台錯誤訊息。");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-12 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <CloudUpload className="w-5 h-5 text-accent" />
                        資料遷移工具 (JSON → Supabase)
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                        將 src/data 下的本地檔案同步到雲端資料庫。建議在正式部署前執行一次。
                    </p>
                </div>
                <button
                    onClick={handleMigrate}
                    disabled={loading}
                    className="flex items-center gap-2 bg-accent hover:bg-yellow-500 text-white px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
                    一鍵遷移資料
                </button>
            </div>

            {results && (
                <div className="mt-4 space-y-2">
                    {results.map((r) => (
                        <div key={r.key} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-100">
                            <span className="text-sm font-medium text-gray-700 capitalize">{r.key}</span>
                            <div className="flex items-center gap-2">
                                {r.success ? (
                                    <>
                                        <span className="text-xs text-green-600">成功 ({r.count} 筆)</span>
                                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    </>
                                ) : (
                                    <>
                                        <span className="text-xs text-red-600">失敗: {r.error}</span>
                                        <AlertCircle className="w-4 h-4 text-red-500" />
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
