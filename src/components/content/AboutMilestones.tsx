"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const milestones = [
    {
        date: "2010.04",
        title: "成立吉陽能源",
        description: "成立吉陽能源，提供太陽能電廠專業顧問服務，專精永續能源解決方案規劃、電廠建置與投資。",
    },
    {
        date: "2015.07",
        title: "成立寬福系統",
        description: "業務擴張，成立寬福系統，專精於太陽能電廠建置，吉陽能源專注於太陽能電廠投資。",
    },
    {
        date: "2019.07",
        title: "成立寬域能源",
        description: "成立「寬域能源股份有限公司」，提供電廠管理診斷系統，並參考歐美國家經驗「線上檢查、現場維修」，大幅提升電廠安全、檢修效率。",
    },
    {
        date: "2022.07",
        title: "巨型屋頂電廠建置",
        description: "建置巨型 3MWp 屋頂太陽能電廠，展現吉陽專業團隊規劃、施工實力。",
    },
    {
        date: "2023.12",
        title: "取得電力交易平台資格",
        description: "取得台電「電力交易平台」資格，提供多元電力規劃服務。",
    },
    {
        date: "2024.07",
        title: "申請再生能源售電業資格",
        description: "申請「再生能源售電業」資格，綠能服務邁進新里程碑。",
    },
];

export function AboutMilestones() {
    const [activeDate, setActiveDate] = useState(milestones[0].date);
    const activeMilestone = useMemo(
        () => milestones.find((milestone) => milestone.date === activeDate) ?? milestones[0],
        [activeDate]
    );

    return (
        <section className="mt-14 rounded-lg bg-white px-5 py-10 sm:px-8 lg:px-10">
            <div className="text-center">
                <p className="text-4xl font-bold tracking-[0.12em] text-accent sm:text-5xl">HISTORY</p>
                <h3 className="mt-2 text-2xl font-bold tracking-normal text-gray-700">吉陽事蹟</h3>
                <div className="mx-auto mt-5 h-px w-10 bg-accent/70" />
            </div>

            <div className="-mx-5 mt-8 overflow-x-auto px-5 py-5 sm:mx-0 sm:px-0">
                <div className="relative flex min-w-[780px] items-center justify-between px-2">
                    <div className="absolute left-8 right-8 top-5 h-px bg-orange-200/80" />
                    {milestones.map((milestone) => {
                        const isActive = milestone.date === activeDate;

                        return (
                            <button
                                key={milestone.date}
                                type="button"
                                onClick={() => setActiveDate(milestone.date)}
                                className="group relative flex min-w-28 flex-col items-center gap-3 text-center"
                                aria-pressed={isActive}
                            >
                                <span
                                    className={`relative z-10 h-10 w-10 rounded-full border-2 bg-white transition-all duration-300 ${
                                        isActive
                                            ? "border-accent shadow-[0_0_0_8px_rgba(249,115,22,0.16)]"
                                            : "border-gray-300 group-hover:border-accent group-hover:shadow-[0_0_0_6px_rgba(249,115,22,0.12)]"
                                    }`}
                                >
                                    <span
                                        className={`absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${
                                            isActive ? "bg-accent" : "bg-gray-200 group-hover:bg-accent"
                                        }`}
                                    />
                                </span>
                                <span
                                    className={`text-xl font-bold tracking-normal transition-colors duration-300 ${
                                        isActive ? "text-accent" : "text-gray-500 group-hover:text-accent"
                                    }`}
                                >
                                    {milestone.date}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeMilestone.date}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="mx-auto mt-6 grid max-w-4xl gap-6 rounded-lg bg-orange-50/45 p-6 sm:p-8 lg:grid-cols-[0.7fr_1.3fr]"
                >
                    <div>
                        <p className="text-4xl font-bold tracking-normal text-accent">{activeMilestone.date}</p>
                        <h4 className="mt-4 text-2xl font-bold tracking-normal text-gray-950">{activeMilestone.title}</h4>
                    </div>
                    <div className="space-y-5">
                        <p className="text-base font-semibold leading-8 text-gray-700">{activeMilestone.description}</p>
                    </div>
                </motion.div>
            </AnimatePresence>
        </section>
    );
}
