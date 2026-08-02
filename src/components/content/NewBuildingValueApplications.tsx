"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
const applications = [
    {
        id: "building-value",
        tab: "太陽能棚架",
        title: "合法太陽能曬衣棚",
        eyebrow: "建商優化建置成本 x 社區長期收益",
        image: "/uploads/1771557718512_IMG_5218.jpg",
        incentive: "社區曬衣棚改以合法光電設施，協助建商節省原曬衣棚建置成本。",
        benefit: "太陽能屬合法建築應用，後續能為社區管委會創造長期租金或綠電收益。以桃園等電價較高地區為例，預估創造 1 至 2 成租金收入。",
    },
    {
        id: "multi-source",
        tab: "停電備援設施",
        title: "儲能系統 + 充電樁應用",
        eyebrow: "時間電價 x 電網調節",
        image: "/images/consultancy/energy-storage-revenue.jpg",
        incentive: "不以發電為核心，而是將太陽能、儲能與充電需求整合規劃。停電時可供給社區住戶特定迴路緊急使用，成為公共設施與住戶生活安全的備援方案，同時為建案商品的差異化亮點。",
        benefit: "透過時間電價價差與電網調節，讓建物能源系統從單一設備升級為多元電力資產，為購屋客戶創造更高經濟效益。",
    },
    {
        id: "future-trend",
        tab: "垂直太陽能設施",
        title: "微型垂直太陽能 / 圍籬欄杆系統",
        eyebrow: "不佔空間 x 建築整合",
        image: "/images/consultancy/ancillary-services.jpg",
        incentive: "將太陽能發電系統融入建築立面、欄杆與圍籬，成為的新型能源應用解決方案。",
        benefit: "具備不佔屋頂空間、兼顧發電與美觀的優勢，成為綠色建築未來應用趨勢。",
    },
];

const tabs = Array.from(new Set(applications.map((application) => application.tab)));

export function NewBuildingValueApplications() {
    const [activeTab, setActiveTab] = useState(tabs[0]);
    const activeApplications = useMemo(
        () => applications.filter((item) => item.tab === activeTab),
        [activeTab]
    );
    const activeApplication = activeApplications[0] ?? applications[0];

    return (
        <section className="mt-20 overflow-hidden rounded-lg bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <h3 className="text-base font-semibold leading-7 text-accent">加值應用</h3>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        新建物可導入的光電加值商品
                    </p>
                    <p className="mt-5 text-lg leading-8 text-gray-600">
                        讓太陽能不只是屋頂上的發電設備，而是提升建物價值、強化備援能力、整合多元電力，並應對未來趨勢的能源解決方案。
                    </p>
                </div>

                <div className="-mx-4 mt-8 overflow-x-auto px-4 py-3 sm:mx-0 sm:flex sm:justify-center sm:px-0">
                    <div className="inline-flex w-max gap-2 rounded-full bg-white/80 p-2 shadow-sm ring-1 ring-gray-200 sm:gap-3">
                    {tabs.map((tab) => {
                        const isActive = tab === activeTab;

                        return (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveTab(tab)}
                                className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                                    isActive
                                        ? "border-accent bg-accent text-white shadow-md shadow-accent/20"
                                        : "border-transparent bg-transparent text-gray-700 hover:scale-105 hover:bg-white hover:text-accent hover:shadow-md hover:shadow-gray-200/70"
                                }`}
                                aria-pressed={isActive}
                            >
                                {tab}
                            </button>
                        );
                    })}
                    </div>
                </div>

                <div className="mt-8 grid overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm lg:grid-cols-[1.05fr_0.95fr]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${activeApplication.id}-image`}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.28, ease: "easeOut" }}
                            className="relative h-[300px] overflow-hidden bg-gray-100 sm:h-[420px] lg:h-[460px]"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={activeApplication.image}
                                alt={activeApplication.title}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex min-h-[360px] items-center p-6 sm:p-8 lg:p-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.28, ease: "easeOut" }}
                                className="w-full space-y-8"
                            >
                                {activeApplications.map((application, index) => {
                                    return (
                                        <div key={application.id} className={index > 0 ? "border-t border-gray-100 pt-8" : ""}>
                                            <h4 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
                                                {application.title}
                                            </h4>
                                            <p className="mt-3 text-sm font-semibold text-accent">{application.eyebrow}</p>

                                            <div className="mt-7 space-y-5">
                                                <div>
                                                    <p className="text-sm font-semibold tracking-wide text-gray-900">特色說明</p>
                                                    <p className="mt-2 text-base leading-7 text-gray-600">{application.incentive}</p>
                                                </div>
                                                <div className="border-t border-gray-100 pt-5">
                                                    <p className="text-sm font-semibold tracking-wide text-gray-900">其它效益</p>
                                                    <p className="mt-2 text-base leading-7 text-gray-600">{application.benefit}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
