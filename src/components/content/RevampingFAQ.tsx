"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

const questions = [
    {
        title: "1. 如何判斷電廠需要舊換新？",
        body: "可先從案場年齡與發電量判斷。若已營運超過 10 年，或台電帳單顯示發電衰退超過合理範圍，就建議安排專業檢測，確認是否有模組老化、熱點、遮陰或設備異常。",
    },
    {
        title: "2. 舊換新會影響原台電合約嗎？",
        body: "一般來說，原案場容量可延續既有躉購條件至合約結束；新增容量則依新設置條件另行規劃。實際仍需依案場合約、容量與申請條件評估。",
    },
    {
        title: "3. 舊設備一定要全部更換嗎？",
        body: "不一定。若逆變器、AC 端或部分基礎設備仍可安全使用，吉陽能源會優先評估保留，並重新計算新模組與既有設備的串並聯配置，降低不必要的重置成本。",
    },
    {
        title: "4. 舊換新只是修復，還是能增加收益？",
        body: "舊換新不只是修復發電量。新一代高效模組能用更少面積達到原容量，釋出的屋頂空間可評估新增容量、綠電交易或後續二次開發，讓老電廠重新變成高效資產。",
    },
    {
        title: "5. 舊換新時需要同步處理屋頂與維運嗎？",
        body: "建議同步評估。模組汰換時若一起檢查支架、浪板、防水、維修走道與日後清洗動線，可降低未來漏水、踩踏模組與維修困難的風險。",
    },
];

export function RevampingFAQ() {
    const [openItems, setOpenItems] = useState([0]);

    const toggleItem = (index: number) => {
        setOpenItems((current) =>
            current.includes(index)
                ? current.filter((item) => item !== index)
                : [...current, index]
        );
    };

    return (
        <section className="bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="rounded-lg bg-orange-50/40 px-4 py-10 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-8">
                            <h2 className="text-base font-semibold leading-7 text-accent">舊換新注意事項</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
                                評估前先確認的 5 件事
                            </p>
                        </div>

                        <div className="space-y-5">
                            {questions.map((question, index) => {
                                const isOpen = openItems.includes(index);

                                return (
                                    <div
                                        key={question.title}
                                        className="group overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleItem(index)}
                                            className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                                            aria-expanded={isOpen}
                                        >
                                            <span className="text-xl font-bold leading-tight text-gray-950 transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                                                {question.title}
                                            </span>
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-red-700 transition-colors duration-300 group-hover:bg-orange-100 group-hover:text-accent">
                                                {isOpen ? <Minus className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
                                            </span>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.32, ease: "easeOut" }}
                                                >
                                                    <div className="px-6 pb-7 sm:px-8">
                                                        <div className="border-t border-orange-100 pt-6">
                                                            <p className="text-lg leading-8 text-gray-600">
                                                                {question.body}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
