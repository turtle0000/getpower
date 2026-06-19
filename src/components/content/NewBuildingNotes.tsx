"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

type NoteContent = {
    heading?: string;
    body: string;
};

type Note = {
    title: string;
    content: NoteContent[];
};

const notes: Note[] = [
    {
        title: "1. 建照型態的差別",
        content: [
            {
                heading: "1.1 光電設計在建照上",
                body: "必須在申請使用執照前，完成太陽能結構與模組施作。",
            },
            {
                heading: "1.2 光電設計未在建照上",
                body: "等建物完工掛上電錶後，太陽能團隊才能正式進場施作，但可在興建時先預留管路與預埋結構。",
            },
        ],
    },
    {
        title: "2. 法規強制性評估（再生能源發展條例）",
        content: [
            {
                body: "建築面積達 1,000 平方公尺（約 300 坪）以上之新建、增建或改建建物，未來將強制要求設置太陽光電（每 20 平方公尺設置 1 瓩）。",
            },
        ],
    },
    {
        title: "3. 地方政府綠建築自治條例",
        content: [
            {
                body: "部分縣市（如台南市）針對指定區域新建物有綠建築等級規範，提早規劃太陽能是提升綠建築指數（容積獎勵）的絕佳手段。",
            },
        ],
    },
    {
        title: "4. 廠房浪板與客製化腳座（針對工業廠房）",
        content: [
            {
                body: "新建廠房多為浪板屋頂，需依浪板型態客製化設計貼合的腳座，並選擇高品質浪板材料，才能確保電廠穩固並兼顧防漏水。",
            },
        ],
    },
    {
        title: "5. 工期與溝通成本",
        content: [
            {
                body: "新建物太陽能因需配合營造工程，整體專案時間通常長達 1 至 2 年，強烈建議選擇具備與營造廠、建築師協同合作經驗的專業廠商。",
            },
        ],
    },
];

export function NewBuildingNotes() {
    const [openItems, setOpenItems] = useState([0]);

    const toggleItem = (index: number) => {
        setOpenItems((current) =>
            current.includes(index)
                ? current.filter((item) => item !== index)
                : [...current, index]
        );
    };

    return (
        <section className="mt-20 rounded-lg bg-orange-50/40 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <h3 className="text-base font-semibold leading-7 text-accent">新建物注意事項</h3>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        規劃前先確認的 5 件事
                    </p>
                </div>

                <div className="space-y-5">
                    {notes.map((note, index) => {
                        const isOpen = openItems.includes(index);

                        return (
                            <div
                                key={note.title}
                                className="group overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleItem(index)}
                                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-xl font-bold leading-tight text-gray-950 transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                                        {note.title}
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
                                                    {note.content.map((item, itemIndex) => (
                                                        <div
                                                            key={`${note.title}-${itemIndex}`}
                                                            className={itemIndex > 0 ? "mt-6 border-t border-orange-100 pt-6" : ""}
                                                        >
                                                            {item.heading && (
                                                                <h4 className="text-xl font-bold leading-8 text-gray-950 sm:text-2xl">
                                                                    {item.heading}
                                                                </h4>
                                                            )}
                                                            <p className={item.heading ? "mt-3 text-lg leading-8 text-gray-600" : "text-lg leading-8 text-gray-600"}>
                                                                {item.body}
                                                            </p>
                                                        </div>
                                                    ))}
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
        </section>
    );
}
