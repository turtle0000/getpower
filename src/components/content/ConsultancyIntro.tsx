"use client";

import { motion } from "framer-motion";

export function ConsultancyIntro() {
    return (
        <section className="overflow-hidden border-t border-gray-100 bg-[#fffdf9]">
            <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-14 px-6 py-20 sm:px-8 sm:py-24 md:grid-cols-[0.9fr_1.1fr] md:gap-14 lg:gap-24 lg:px-8 lg:py-28">
                <div>
                    <p className="text-sm font-semibold text-accent">核心價值</p>
                    <motion.h2
                        className="mt-5 max-w-xl text-4xl font-bold leading-[1.2] tracking-normal text-gray-950 md:text-[40px]"
                        initial={{ color: "#111827" }}
                        whileInView={{
                            color: ["#111827", "#f97316", "#111827"],
                        }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{
                            duration: 1.35,
                            times: [0, 0.48, 1],
                            ease: "easeInOut",
                        }}
                    >
                        吉陽電力顧問到底在做什麼？
                    </motion.h2>
                    <p className="mt-10 text-xl font-bold leading-8 text-gray-600 sm:text-2xl">
                        為每一度電，創造最大價值
                    </p>
                </div>

                <div className="md:pt-12">
                    <p className="text-lg leading-9 text-gray-600">
                        吉陽電力顧問不是單純裝太陽能、賣儲能或提供節能設備，而是從企業的用電現況與數據出發，整合再生能源政策、綠電交易、儲能收益與電力市場機制。
                    </p>
                    <p className="mt-6 text-lg leading-9 text-gray-600">
                        我們協助企業找出最合適的能源配置，降低用電成本、創造額外收益，並一步步做到
                        <span className="font-bold text-accent">「電力收益最大化」</span>。
                    </p>

                    <a
                        href="#assessment-form"
                        className="mt-10 hidden w-fit items-center gap-4 rounded-full bg-gray-200 px-7 py-4 text-sm font-semibold text-gray-600 transition-colors hover:bg-accent hover:text-white md:flex"
                    >
                        了解顧問服務
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
