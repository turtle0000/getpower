"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, CheckCircle2, Cpu, PieChart, Zap } from "lucide-react";

const stages = [
    {
        number: "01",
        shortName: "能源健檢",
        englishName: "DIAGNOSIS",
        name: "第一階段：能源數據健檢",
        highlight: "不是先談設備，而是先談電。",
        description: "蒐集資料並盤點現狀，建立所有能源優化的數據基礎。",
        icon: BarChart3,
        details: ["收集用電資料", "尖峰／離峰負載分佈分析", "契約容量使用率分析", "電價結構與制度盤點", "可參與政策與市場機制盤點"],
        outputs: ["工廠能源體質報告", "尖離峰差異與容量壓力圖", "制度適配性分析"],
    },
    {
        number: "02",
        shortName: "情境模擬",
        englishName: "SIMULATION",
        name: "第二階段：多模型情境模擬",
        highlight: "同時比較制度組合，找出真正有利的路徑。",
        description: "將太陽能、儲能、售電與電力市場機制放入同一套模型評估。",
        icon: Cpu,
        details: ["太陽能自發自用模型", "全額售電模型", "儲能套利模型", "降契約容量模型", "需量反應與輔助服務參與模型"],
        outputs: ["各方案 IRR／回收年限比較", "20 年現金流模型", "風險敏感度分析"],
    },
    {
        number: "03",
        shortName: "組合設計",
        englishName: "OPTIMIZATION",
        name: "第三階段：最佳組合設計",
        highlight: "不是選設備，而是選收益結構。",
        description: "依照企業需求、預算與風險承受度，設計最適合的能源資產組合。",
        icon: PieChart,
        details: ["太陽能或儲能單獨建置", "太陽能＋儲能", "儲能＋需量反應市場", "太陽能＋售電＋需量反應", "評估暫緩建置的必要性"],
        outputs: ["最終配置方案建議", "設備選型與技術介接規格", "預估收益報告"],
    },
    {
        number: "04",
        shortName: "動態優化",
        englishName: "OPTIMIZATION LOOP",
        name: "第四階段：動態優化與自我學習",
        highlight: "能源系統不是建置完成就結束。",
        description: "持續依實際運轉數據調整策略，讓能源資產逐年提升效率。",
        icon: Zap,
        details: ["儲能容量升級評估", "契約容量優化建議", "充放電策略調整", "可調度負載啟動建議", "電力市場參與策略重整"],
        outputs: ["數據回歸分析與優化建議", "運行監測與偏差預警", "年度效率提升方案"],
    },
];

export function ConsultancyStages() {
    const [activeStage, setActiveStage] = useState(0);
    const selectedStage = stages[activeStage];

    const selectStage = (index: number, element?: HTMLButtonElement) => {
        setActiveStage(index);
        element?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });
    };

    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-accent">服務流程</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
                        閉環式的能源資產管理
                    </p>
                    <p className="mt-4 text-lg leading-8 text-gray-600">
                        分析 → 設計 → 建置 → 優化 → 再分析，讓每一度電持續發揮最大價值。
                    </p>
                </div>

                <div className="-mx-6 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[16vw] pb-8 md:mx-0 md:mt-12 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
                    {stages.map((stage, index) => {
                        const isActive = activeStage === index;

                        return (
                            <button
                                key={stage.number}
                                type="button"
                                onPointerEnter={(event) => {
                                    if (event.pointerType === "mouse") {
                                        selectStage(index);
                                    }
                                }}
                                onPointerDown={(event) => selectStage(index, event.currentTarget)}
                                onFocus={(event) => selectStage(index, event.currentTarget)}
                                onClick={(event) => selectStage(index, event.currentTarget)}
                                className="group relative min-w-[68vw] snap-center text-center focus-visible:outline-none sm:min-w-[48vw] md:min-w-0"
                                aria-pressed={isActive}
                            >
                                {index < stages.length - 1 && (
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute top-[95px] left-[calc(50%+98px)] z-0 hidden h-px w-[calc(100%+1rem-196px)] bg-orange-200 md:top-[75px] md:left-[calc(50%+78px)] md:block md:w-[calc(100%+1rem-156px)] lg:top-[84px] lg:left-[calc(50%+86px)] lg:w-[calc(100%+1rem-172px)]"
                                    >
                                        <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-orange-300" />
                                    </span>
                                )}
                                <motion.div
                                    animate={{
                                        scale: isActive ? 1.06 : 1,
                                        boxShadow: isActive
                                            ? "0 0 0 2px rgba(249,115,22,.45), 0 20px 45px rgba(249,115,22,.24)"
                                            : "0 0 0 1px rgba(249,115,22,.28)",
                                    }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="relative z-10 mx-auto flex aspect-square w-full max-w-[190px] items-center justify-center rounded-full bg-orange-50/40 sm:max-w-[210px] md:max-w-[150px] lg:max-w-[168px]"
                                >
                                    <stage.icon
                                        className={`h-16 w-16 transition-colors duration-300 sm:h-20 sm:w-20 md:h-[58px] md:w-[58px] lg:h-16 lg:w-16 ${
                                            isActive ? "text-accent" : "text-orange-300"
                                        }`}
                                        strokeWidth={1.15}
                                        aria-hidden="true"
                                    />
                                </motion.div>

                                <span
                                    className={`mx-auto mt-7 inline-flex rounded-full border px-5 py-1 text-sm font-semibold transition-colors md:mt-5 ${
                                        isActive
                                            ? "border-accent bg-accent text-white"
                                            : "border-gray-200 bg-white text-gray-500"
                                    }`}
                                >
                                    階段 {stage.number}
                                </span>
                                <span className="mt-5 block text-lg font-medium text-gray-700 sm:text-xl md:mt-4 md:text-xl">
                                    {stage.englishName}
                                </span>
                                <span className="mt-2 block text-base font-bold text-gray-800 md:text-lg">
                                    {stage.shortName}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="mt-10 min-h-[390px] overflow-hidden border-t border-orange-100 pt-10">
                    <AnimatePresence mode="wait">
                        <motion.article
                            key={selectedStage.number}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.32, ease: "easeOut" }}
                            className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"
                        >
                            <div>
                                <p className="text-sm font-semibold tracking-[0.16em] text-accent">
                                    STAGE {selectedStage.number}
                                </p>
                                <h3 className="mt-4 text-3xl font-bold tracking-normal text-gray-950">
                                    {selectedStage.name}
                                </h3>
                                <p className="mt-6 text-xl font-bold text-accent">
                                    {selectedStage.highlight}
                                </p>
                                <p className="mt-3 text-lg leading-8 text-gray-600">
                                    {selectedStage.description}
                                </p>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div className="border-l-2 border-orange-200 pl-5">
                                    <h4 className="font-bold text-gray-950">執行內容</h4>
                                    <ul className="mt-5 space-y-3">
                                        {selectedStage.details.map((detail) => (
                                            <li key={detail} className="flex gap-3 text-sm leading-6 text-gray-600">
                                                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-accent" />
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="border-l-2 border-orange-200 pl-5">
                                    <h4 className="font-bold text-gray-950">階段產出</h4>
                                    <ul className="mt-5 space-y-3">
                                        {selectedStage.outputs.map((output) => (
                                            <li key={output} className="flex gap-3 text-sm leading-6 text-gray-600">
                                                <span className="mt-2 h-2 w-2 flex-none rounded-full bg-accent" />
                                                <span>{output}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.article>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
