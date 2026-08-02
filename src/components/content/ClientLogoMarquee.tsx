"use client";

import { useMemo, useState } from "react";

const clientGroups = {
    all: {
        label: "全部",
        clients: [
            { name: "半畝塘", src: "/images/clients/transparent/banmutang.png" },
            { name: "立信建設", src: "/images/clients/transparent/lishin.png" },
            { name: "九典聯合建築師事務所", src: "/images/clients/transparent/baf.png" },
            { name: "CTCI 中鼎集團", src: "/images/clients/transparent/ctci.png" },
            { name: "福清營造", src: "/images/clients/transparent/fortune.png" },
            { name: "NOVATEK 聯詠科技", src: "/images/clients/transparent/novatek.png" },
        ],
    },
    developers: {
        label: "建設公司",
        clients: [
            { name: "半畝塘", src: "/images/clients/transparent/banmutang.png" },
            { name: "立信建設", src: "/images/clients/transparent/lishin.png" },
        ],
    },
    architects: {
        label: "建築師",
        clients: [
            { name: "九典聯合建築師事務所", src: "/images/clients/transparent/baf.png" },
        ],
    },
    contractors: {
        label: "營造廠",
        clients: [
            { name: "CTCI 中鼎集團", src: "/images/clients/transparent/ctci.png" },
            { name: "福清營造", src: "/images/clients/transparent/fortune.png" },
        ],
    },
    owners: {
        label: "起造人",
        clients: [
            { name: "NOVATEK 聯詠科技", src: "/images/clients/transparent/novatek.png" },
        ],
    },
} as const;

type ClientGroupKey = keyof typeof clientGroups;

const clientGroupKeys = Object.keys(clientGroups) as ClientGroupKey[];

export function ClientLogoMarquee() {
    const [selectedGroup, setSelectedGroup] = useState<ClientGroupKey>("all");
    const activeClients = clientGroups[selectedGroup].clients;
    const marqueeClients = useMemo(
        () => Array.from({ length: 6 }, () => activeClients).flat(),
        [activeClients]
    );

    return (
        <section className="overflow-hidden bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    合作過客戶
                </h2>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    {clientGroupKeys.map((groupKey) => {
                        const isActive = selectedGroup === groupKey;

                        return (
                            <button
                                key={groupKey}
                                type="button"
                                onClick={() => setSelectedGroup(groupKey)}
                                className={`rounded-full border px-5 py-2 text-sm font-semibold transition duration-200 sm:text-base ${
                                    isActive
                                        ? "border-primary bg-primary text-white shadow-md"
                                        : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-sm"
                                }`}
                            >
                                {clientGroups[groupKey].label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="relative mt-12">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 to-transparent" />

                <div className="overflow-hidden">
                    <div
                        key={selectedGroup}
                        className="flex w-max items-center gap-10 animate-logo-marquee"
                    >
                        {marqueeClients.map((client, index) => (
                            <div
                                key={`${client.name}-${index}`}
                                className="flex h-28 w-60 shrink-0 items-center justify-center px-8 transition duration-300 hover:scale-105"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={client.src}
                                    alt={client.name}
                                    className="max-h-16 w-auto max-w-44 object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
