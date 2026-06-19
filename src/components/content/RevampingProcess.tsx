import { Activity, Gauge, RefreshCw, TrendingUp } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "發電數據健檢",
        description: "先從台電帳單、監控數據與歷年發電曲線判斷，確認衰退是否已超出正常老化範圍。",
        image: "/uploads/1771551374436_1ae23025-ca33-4bfc-bcc7-10017358735a.jpeg",
        icon: Activity,
    },
    {
        number: "02",
        title: "現場檢測診斷",
        description: "檢查模組變色、熱點、遮陰、髒污與 IV Curve 異常，找出發電量雪崩式下滑的真正原因。",
        image: "/uploads/1771551383088_55c5804b-5583-4d44-83ca-b5c5af1b07d2.png",
        icon: Gauge,
    },
    {
        number: "03",
        title: "汰換與系統重整",
        description: "導入新一代高效模組，重新計算串並聯與設備配置，盡可能保留仍可使用的既有設備。",
        image: "/uploads/1771149608578_LINE_ALBUM_新模組空拍_260215_1.jpg",
        icon: RefreshCw,
    },
    {
        number: "04",
        title: "收益最佳化",
        description: "恢復原容量發電表現，並利用高效模組釋出的屋頂空間，評估新增容量或綠電交易收益。",
        image: "/uploads/1771551829145_LINE_ALBUM_灃輝三期空拍_260220_1.jpg",
        icon: TrendingUp,
    },
];

export function RevampingProcess() {
    return (
        <section className="bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-3xl lg:mx-0">
                    <h2 className="text-base font-semibold leading-7 text-accent">Repowering 導入流程</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
                        從異常診斷到收益重整
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        吉陽能源不是只替換模組，而是重新檢視老電廠的設備、屋頂、合約與收益配置，讓案場回到下一個 20 年的穩定營運。
                    </p>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-2">
                    {steps.map((step) => (
                        <article
                            key={step.number}
                            className="group grid overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl sm:grid-cols-[0.9fr_1fr]"
                        >
                            <div className="h-64 overflow-hidden bg-gray-100 sm:h-auto">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={step.image}
                                    alt={step.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-7 sm:p-8">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white transition-colors duration-300 group-hover:bg-accent">
                                        <step.icon className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <span className="text-lg font-semibold text-accent transition-transform duration-300 group-hover:translate-x-1">
                                        {step.number}
                                    </span>
                                </div>
                                <h3 className="mt-7 text-2xl font-bold tracking-tight text-gray-950">
                                    {step.title}
                                </h3>
                                <p className="mt-4 text-base leading-7 text-gray-600">
                                    {step.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
