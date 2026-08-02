"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

const offices = [
    {
        name: "台中辦公室",
        address: "406台中市北屯區瑞昌街63號",
        href: "https://www.google.com/maps/search/?api=1&query=406%E5%8F%B0%E4%B8%AD%E5%B8%82%E5%8C%97%E5%B1%AF%E5%8D%80%E7%91%9E%E6%98%8C%E8%A1%9763%E8%99%9F",
        hotspotClass: "left-[53%] top-[42%]",
    },
    {
        name: "高雄總部",
        address: "825高雄市橋頭區新莊路56號",
        href: "https://www.google.com/maps/search/?api=1&query=825%E9%AB%98%E9%9B%84%E5%B8%82%E6%A9%8B%E9%A0%AD%E5%8D%80%E6%96%B0%E8%8E%8A%E8%B7%AF56%E8%99%9F",
        hotspotClass: "left-[43%] top-[67%]",
    },
];

export function AboutLocations() {
    const [activeOffice, setActiveOffice] = useState<string | null>(null);

    return (
        <section className="relative isolate mt-14 overflow-hidden rounded-lg px-6 py-12 text-white shadow-lg sm:px-10 lg:px-12">
            <div
                className="absolute inset-0 -z-20 scale-105 bg-cover bg-center blur-sm"
                style={{
                    backgroundImage: "url('/uploads/1771149402122_LINE_ALBUM_結構完工空拍照_260215_1.jpg')",
                }}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gray-950/78 via-gray-800/58 to-gray-900/56" />
            <div className="absolute inset-0 -z-10 bg-white/10" />
            <div className="absolute inset-0 -z-10 bg-accent/10 mix-blend-overlay" />

            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
                <div>
                    <p className="bg-gradient-to-r from-accent via-orange-300 to-yellow-200 bg-clip-text text-5xl font-light leading-none tracking-[0.04em] text-transparent drop-shadow-[0_10px_28px_rgba(249,115,22,0.22)] sm:text-6xl lg:text-7xl">
                        OUR
                        <br />
                        LOCATIONS
                    </p>
                    <h3 className="mt-6 text-2xl font-bold tracking-normal text-gray-100">
                        吉陽能源據點
                    </h3>
                    <p className="mt-5 max-w-sm text-base leading-7 text-gray-300">
                        以高雄總部與台中辦公室串聯南北服務，提供全台太陽能、電力顧問與長期維運的在地支援。
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
                    <div className="relative mx-auto h-[430px] w-full max-w-[430px] overflow-hidden rounded-lg">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/uploads/about-location-map.png"
                            alt="台灣地圖"
                            className="h-full w-full object-cover object-center opacity-100 drop-shadow-[0_24px_44px_rgba(0,0,0,0.32)]"
                        />
                        {offices.map((office) => (
                            <button
                                key={office.name}
                                type="button"
                                aria-label={`查看${office.name}`}
                                onMouseEnter={() => setActiveOffice(office.name)}
                                onMouseLeave={() => setActiveOffice(null)}
                                onFocus={() => setActiveOffice(office.name)}
                                onBlur={() => setActiveOffice(null)}
                                className={`absolute ${office.hotspotClass} flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900`}
                            >
                                <span className="absolute h-full w-full animate-ping rounded-full bg-accent/30" />
                                <span className="absolute h-9 w-9 rounded-full bg-accent/35" />
                                <span className="relative h-4 w-4 rounded-full bg-white shadow-[0_0_18px_rgba(249,115,22,0.9)]" />
                            </button>
                        ))}
                    </div>

                    <div className="space-y-5">
                        {offices.map((office) => (
                            <Link
                                key={office.name}
                                href={office.href}
                                target="_blank"
                                rel="noreferrer"
                                onMouseEnter={() => setActiveOffice(office.name)}
                                onMouseLeave={() => setActiveOffice(null)}
                                onFocus={() => setActiveOffice(office.name)}
                                onBlur={() => setActiveOffice(null)}
                                className={`group block rounded-lg border p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:bg-white/15 ${
                                    activeOffice === office.name
                                        ? "scale-[1.04] border-accent/80 bg-white/18 shadow-2xl"
                                        : "border-white/20 bg-white/10"
                                }`}
                            >
                                <div className="flex items-center gap-3 text-xl font-bold tracking-normal text-white">
                                    <MapPin className="h-5 w-5 text-accent" />
                                    {office.name}
                                </div>
                                <p className="mt-3 text-sm font-semibold leading-7 text-gray-200">{office.address}</p>
                                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                    Google Map
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
