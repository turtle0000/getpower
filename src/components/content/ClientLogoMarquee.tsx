const clients = [
    { name: "半畝塘", src: "/images/clients/transparent/banmutang.png" },
    { name: "立信建設", src: "/images/clients/transparent/lishin.png" },
    { name: "九典聯合建築師事務所", src: "/images/clients/transparent/baf.png" },
    { name: "CTCI 中鼎集團", src: "/images/clients/transparent/ctci.png" },
    { name: "福清營造", src: "/images/clients/transparent/fortune.png" },
    { name: "NOVATEK 聯詠科技", src: "/images/clients/transparent/novatek.png" },
] as const;

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
    return (
        <div
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
            aria-hidden={duplicate || undefined}
        >
            {clients.map((client) => (
                <div
                    key={client.name}
                    className="flex h-24 w-48 shrink-0 items-center justify-center px-6 transition duration-300 hover:scale-105 sm:h-28 sm:w-60 sm:px-8"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={client.src}
                        alt={duplicate ? "" : client.name}
                        className="max-h-14 w-auto max-w-36 object-contain sm:max-h-16 sm:max-w-44"
                    />
                </div>
            ))}
        </div>
    );
}

export function ClientLogoMarquee() {
    return (
        <section className="overflow-hidden bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    合作過客戶
                </h2>
            </div>

            <div className="relative mt-10 sm:mt-12">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent sm:w-24" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent sm:w-24" />

                <div className="overflow-hidden">
                    <div className="flex w-max animate-logo-marquee">
                        <LogoRow />
                        <LogoRow duplicate />
                    </div>
                </div>
            </div>
        </section>
    );
}
