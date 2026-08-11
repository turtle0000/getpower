import Link from "next/link";

const coreServices = [
    {
        number: "01",
        eyebrow: "NEW BUILDINGS",
        title: "新建物電廠建置與規劃",
        description: "從建築設計階段導入光電規劃，整合結構、防水與維運。",
        href: "/new-buildings",
        image: "/uploads/LINE_ALBUM_忠孝國小空拍_250710_2.jpg",
    },
    {
        number: "02",
        eyebrow: "REVAMPING",
        title: "太陽能汰舊換新",
        description: "替老舊電廠重新配置模組與系統，提升發電效率與收益。",
        href: "/revamping",
        image: "/images/articles/solar-old-for-new-exchange/cover.jpg",
    },
    {
        number: "03",
        eyebrow: "CONSULTANCY",
        title: "電力整合顧問",
        description: "整合再生能源、儲能、綠電交易與用電策略，讓每一度電更有價值。",
        href: "/consultancy",
        image: "/images/consultancy/renewable-policy.jpg",
    },
    {
        number: "04",
        eyebrow: "SELF BUILT",
        title: "電廠建置與出租",
        description: "協助屋頂資產轉化為穩定收益，提供建置、投資與出租評估。",
        href: "/self-built",
        image: "/uploads/1771149608578_LINE_ALBUM_新模組空拍_260215_1.jpg",
    },
    {
        number: "05",
        eyebrow: "SPECIAL SOLAR",
        title: "創新太陽能方案",
        description: "突破傳統屋頂限制，拓展垂直、圍籬與特殊場域發電應用。",
        href: "/special-projects",
        image: "/uploads/1771728656122_LINE_ALBUM_台南-工研院無人商店_260222_1.jpg",
    },
];

export function AboutCoreServices() {
    return (
        <section className="mt-12 overflow-hidden sm:mt-14">
            <div className="mb-8 max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                    Core Services
                </p>
                <h3 className="mt-3 text-3xl font-bold tracking-normal text-gray-900 sm:text-4xl">
                    五大核心服務
                </h3>
                <p className="mt-4 text-base leading-8 text-gray-600 sm:text-lg">
                    從建置、更新到電力顧問，完整串聯企業能源轉型需求。
                </p>
            </div>

            <div className="-mx-6 overflow-hidden rounded-lg shadow-xl lg:-mx-8">
                <div className="flex snap-x snap-mandatory overflow-x-auto">
                    {coreServices.map((service) => (
                        <Link
                            key={service.number}
                            href={service.href}
                            className="group relative h-[460px] w-[82vw] shrink-0 snap-start overflow-hidden bg-primary outline-none transition-shadow duration-300 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-accent sm:w-[360px] lg:h-[560px] lg:w-[400px]"
                            aria-label={`前往${service.title}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={service.image}
                                alt={service.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-black/10" />
                            <div className="absolute inset-x-0 bottom-0 p-7 text-left text-white sm:p-8">
                                <div className="mb-4 flex items-center gap-4">
                                    <span className="h-px w-10 bg-accent" />
                                    <span className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                                        {service.eyebrow}
                                    </span>
                                </div>
                                <div className="flex items-end justify-between gap-5">
                                    <h4 className="max-w-[15rem] text-3xl font-bold leading-tight tracking-normal sm:text-4xl">
                                        {service.title}
                                    </h4>
                                    <span className="pb-1 text-lg font-semibold text-white/90">
                                        {service.number}
                                    </span>
                                </div>
                                <p className="mt-5 max-w-md text-base leading-7 text-gray-100">
                                    {service.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
