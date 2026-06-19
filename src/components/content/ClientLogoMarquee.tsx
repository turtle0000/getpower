const clients = [
    { name: "半畝塘", src: "/images/clients/transparent/banmutang.png" },
    { name: "力信建設", src: "/images/clients/transparent/lishin.png" },
    { name: "九典聯合建築師事務所", src: "/images/clients/transparent/baf.png" },
    { name: "CTCI 中鼎集團", src: "/images/clients/transparent/ctci.png" },
    { name: "福清營造", src: "/images/clients/transparent/fortune.png" },
    { name: "NOVATEK 聯詠科技", src: "/images/clients/transparent/novatek.png" },
];

export function ClientLogoMarquee() {
    const marqueeClients = [...clients, ...clients];

    return (
        <section className="overflow-hidden bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900">
                    合作過客戶
                </h2>
            </div>

            <div className="relative mt-10">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 to-transparent" />

                <div className="overflow-hidden">
                    <div className="flex w-max items-center gap-10 animate-logo-marquee">
                        {marqueeClients.map((client, index) => (
                            <div
                                key={`${client.name}-${index}`}
                                className="flex h-28 w-60 shrink-0 items-center justify-center px-8"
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
