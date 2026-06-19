"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ConsultancyIntegration() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const integrations = [
        {
            title: "再生能源政策",
            description: "追蹤國家最新能源法規與永續發展政策。",
            image: "/images/consultancy/renewable-policy.jpg",
        },
        {
            title: "綠電交易制度",
            description: "參與太陽能與風能等再生能源憑證與電力交易。",
            image: "/images/consultancy/green-power-trading.jpg",
        },
        {
            title: "電力輔助服務市場",
            description: "參與台電調頻輔助服務 (AFC) 與即時備轉。",
            image: "/images/consultancy/ancillary-services.jpg",
        },
        {
            title: "儲能收益模型",
            description: "精算儲能設備在不同市場機制下的投資報酬率。",
            image: "/images/consultancy/energy-storage-revenue.jpg",
        },
        {
            title: "工廠負載數據分析",
            description: "深入分析企業用電特性，規畫最合適的參與方案。",
            image: "/images/consultancy/factory-load-analysis.jpg",
        }
    ];

    const outcomes = [
        {
            eyebrow: "LOWER ENERGY COSTS",
            title: "降低能源成本",
            description: "分析用電曲線與契約容量，整合節能、太陽能與儲能配置，降低企業長期用電支出。",
            image: "/images/consultancy/outcomes/lower-energy-cost.jpg",
        },
        {
            eyebrow: "CREATE NEW REVENUE",
            title: "創造額外收益",
            description: "透過綠電交易、需量反應與電力輔助服務，讓既有能源設備轉化為新的收益來源。",
            image: "/images/consultancy/outcomes/create-revenue.jpg",
        },
        {
            eyebrow: "CARBON MANAGEMENT",
            title: "提升碳管理能力",
            description: "建立可追蹤的再生能源與用電資料，協助企業回應減碳目標、供應鏈要求與永續揭露。",
            image: "/images/consultancy/outcomes/carbon-management.jpg",
        },
        {
            eyebrow: "ENERGY RESILIENCE",
            title: "提供能源韌性",
            description: "結合分散式發電與儲能備援，降低停電與尖峰用電衝擊，提升營運持續能力。",
            image: "/images/consultancy/outcomes/energy-resilience.jpg",
        },
    ];

    const scrollCards = (direction: "prev" | "next") => {
        scrollRef.current?.scrollBy({
            left: direction === "next" ? 340 : -340,
            behavior: "smooth",
        });
    };

    return (
        <div className="bg-slate-50 py-24 sm:py-32 border-t border-slate-200">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-accent uppercase tracking-wide">政策整合 × 市場機制 × 技術配置</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:whitespace-nowrap">
                        不只提供技術，更提供完整的電力解決方案
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-10">
                    {/* Integration Points */}
                    <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
                        <div
                            ref={scrollRef}
                            className="-mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-4 scroll-smooth"
                        >
                            {integrations.map((item) => (
                                <article
                                    key={item.title}
                                    className="group relative h-[360px] min-w-[260px] snap-start overflow-hidden rounded-2xl bg-primary shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-w-[310px]"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
                                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                        <h4 className="text-2xl font-bold tracking-tight">{item.title}</h4>
                                        <p className="mt-4 translate-y-4 text-base leading-7 text-gray-100 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                                            {item.description}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="mt-5 flex justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => scrollCards("prev")}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-sm transition-colors hover:border-accent hover:text-accent"
                                aria-label="上一張"
                            >
                                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollCards("next")}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-sm transition-colors hover:border-accent hover:text-accent"
                                aria-label="下一張"
                            >
                                <ChevronRight className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    {/* Outcomes */}
                    <div className="bg-[#fffdf9] px-2 py-10 sm:px-8 sm:py-14">
                        <h3 className="border-l-4 border-accent pl-4 text-3xl font-bold text-gray-950">
                            協助企業達成
                        </h3>

                        <div className="mt-12 grid gap-x-12 gap-y-16 md:grid-cols-2 lg:gap-x-20">
                            {outcomes.map((item, index) => (
                                <article
                                    key={item.title}
                                    className={index % 2 === 1 ? "group md:mt-20" : "group"}
                                >
                                    <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                    <p className="mt-8 text-3xl font-medium leading-none tracking-normal text-accent sm:text-4xl">
                                        {item.eyebrow}
                                    </p>
                                    <h4 className="mt-7 text-2xl font-bold tracking-normal text-gray-700 sm:text-3xl">
                                        {item.title}
                                    </h4>
                                    <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
                                        {item.description}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <div className="mt-16 border-t border-orange-100 pt-10 text-center">
                            <p className="text-xl font-bold text-gray-800 sm:text-2xl">
                                讓您的電力資產，從「成本負擔」轉化為「獲利來源」。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
