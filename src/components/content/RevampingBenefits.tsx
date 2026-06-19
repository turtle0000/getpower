"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const benefits = [
    {
        name: "空間利用率與容量的跨世代跳躍",
        description: "早期的多晶或薄膜模組受限於技術，效率遠低於現在的高效單晶模組。汰舊換新可讓您的發電容量至少增加一倍，薄膜案場甚至可達 3 到 5 倍。",
        image: "/uploads/1771149608578_LINE_ALBUM_新模組空拍_260215_1.jpg",
        alt: "太陽能模組舊換新後的案場空拍",
    },
    {
        name: "綠電市場的高經濟價值",
        description: "原有的高補貼電價合約依然有效，優先保障基礎收益。新增容量則可投入綠電交易市場，獲取更優異的價格收益，實現「雙軌收益」。",
        image: "/uploads/1771146692863_LINE_ALBUM_2026212中華保溫_260214_3.jpg",
        alt: "大型屋頂太陽能案場",
    },
    {
        name: "環境干擾優化與結構升級",
        description: "重新規劃避開遮陰與粉塵影響，並同步翻新老舊屋頂解決漏水問題。不僅修補發電損失，更讓案場結構安全回歸健康營運。",
        image: "/uploads/1771732437128_LINE_ALBUM_防水鋼構_260222_2.jpg",
        alt: "太陽能屋頂防水與結構整合",
    },
    {
        name: "投資回收期短，資產價值倍增",
        description: "部分案場實測發電衰減嚴重，透過汰舊換新，不僅解決效能問題，更能大幅縮短投資回收期。這是目前極具競爭力的資產活化方案。",
        image: "/uploads/1771162137685_LINE_ALBUM_新模組空拍_260215_1.jpg",
        alt: "汰舊換新後提升收益的太陽能電廠",
    },
];

export function RevampingBenefits() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeBenefit = benefits[activeIndex];

    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-accent">為什麼即使「沒問題」也要換？</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        別讓「每年 1% 衰減」成為資產增值的絆腳石
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        許多業主認為只要案場沒壞就不需要換，但在綠能技術日新月異的今天，「現狀維持」往往意味著錯失巨大的獲利機會。
                    </p>
                </div>

                <div className="mt-16 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:items-center">
                    <div className="relative overflow-hidden rounded-lg bg-slate-100 shadow-sm">
                        <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeBenefit.image}
                                    initial={{ opacity: 0, scale: 1.03 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={activeBenefit.image}
                                        alt={activeBenefit.alt}
                                        fill
                                        sizes="(min-width: 1024px) 52vw, 100vw"
                                        className="object-cover"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="divide-y divide-gray-200">
                        {benefits.map((benefit, index) => {
                            const isActive = activeIndex === index;

                            return (
                                <button
                                    key={benefit.name}
                                    type="button"
                                    className="group block w-full py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
                                    onPointerEnter={(event) => {
                                        if (event.pointerType === "mouse") {
                                            setActiveIndex(index);
                                        }
                                    }}
                                    onClick={() => setActiveIndex(index)}
                                    aria-expanded={isActive}
                                >
                                    <div className="grid gap-4 sm:grid-cols-[88px_1fr] sm:items-baseline">
                                        <div
                                            className={`text-sm font-bold tracking-[0.12em] transition-colors duration-300 ${
                                                isActive ? "text-accent" : "text-gray-400 group-hover:text-accent"
                                            }`}
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </div>
                                        <div>
                                            <h3
                                                className={`text-xl font-bold tracking-normal transition-colors duration-300 sm:text-2xl ${
                                                    isActive ? "text-gray-950" : "text-gray-500 group-hover:text-gray-900"
                                                }`}
                                            >
                                                {benefit.name}
                                            </h3>
                                            <AnimatePresence initial={false}>
                                                {isActive && (
                                                    <motion.p
                                                        initial={{ height: 0, opacity: 0, y: -6 }}
                                                        animate={{ height: "auto", opacity: 1, y: 0 }}
                                                        exit={{ height: 0, opacity: 0, y: -6 }}
                                                        transition={{ duration: 0.28, ease: "easeOut" }}
                                                        className="mt-4 overflow-hidden text-base leading-7 text-gray-600"
                                                    >
                                                        {benefit.description}
                                                    </motion.p>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
