import { getVideos } from "@/app/actions/videoActions";
import { getRecords } from "@/app/actions/recordActions";
import { getCases } from "@/app/actions/caseActions";
import { VideoGrid } from "@/components/content/VideoGrid";
import { TrackRecordGallery } from "@/components/content/TrackRecordGallery";
import { CaseStudyList } from "@/components/content/CaseStudyList";
import { AssessmentForm } from "@/components/forms/AssessmentForm";
import { RevampingBenefits } from "@/components/content/RevampingBenefits";
import { RevampingNeedComparison } from "@/components/content/RevampingNeedComparison";
import { RevampingProcess } from "@/components/content/RevampingProcess";
import { RevampingFAQ } from "@/components/content/RevampingFAQ";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";

import { AlertTriangle, CalendarClock, CloudSun, Factory, LineChart } from "lucide-react";

const revampingSignals = [
    {
        title: "超過 10 年的案場",
        description: "進入模組老化與設備汰換的關鍵觀察期。",
        icon: CalendarClock,
    },
    {
        title: "使用早期薄膜模組",
        description: "效率與現代高效模組落差大，屋頂仍有增容潛力。",
        icon: Factory,
    },
    {
        title: "發電衰減超過合理曲線",
        description: "若不是每年緩慢衰退，就需要檢查是否有異常故障。",
        icon: LineChart,
    },
    {
        title: "屋頂結構老舊鏽蝕",
        description: "支架、浪板與防水層需一起評估，避免後續安全風險。",
        icon: AlertTriangle,
    },
    {
        title: "有遮蔭或污染問題",
        description: "遮陰、髒污與熱點會加速模組老化並拉低發電表現。",
        icon: CloudSun,
    },
];

export default async function RevampingPage() {
    const allVideos = await getVideos();
    const revampVideos = allVideos
        .filter(v => v.category === "Revamping" && v.isVisible !== false)
        .slice(0, 4);

    const allCases = await getCases();
    const revampingCases = allCases.filter(c => c.category === "Revamping");

    const allRecords = await getRecords();
    const revampingRecords = allRecords.filter(r => r.category === "Revamping");

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-primary px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
                <div className="absolute inset-0 -z-20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/uploads/1771149608578_LINE_ALBUM_新模組空拍_260215_1.jpg"
                        alt="太陽能模組舊換新案場空拍"
                        className="h-full w-full object-cover animate-hero-slow-zoom"
                    />
                </div>
                <div className="absolute inset-0 -z-10 bg-primary/45"></div>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/50 to-primary/10"></div>
                <div className="mx-auto max-w-7xl">
                    <div className="max-w-3xl py-6 text-left sm:py-10 lg:py-14">
                        <p className="text-base font-semibold leading-7 text-accent">Repowering 舊換新</p>
                        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                            太陽能模組舊換新
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
                            不只是修復，而是容量翻倍的投資升級。
                            您的屋頂，是否正以十年前的技術在跑現在的電價？
                        </p>
                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <a
                                href="#assessment-form"
                                className="rounded-md bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-yellow-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                立即免費評估
                            </a>
                            <a href="#improvement-cases" className="text-sm font-semibold leading-6 text-white hover:text-accent transition-colors">
                                查看改善案例 <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits Section */}
            <ScrollFadeIn>
                <RevampingBenefits />
            </ScrollFadeIn>

            {/* Comparison Section */}
            <ScrollFadeIn>
                <RevampingNeedComparison />
            </ScrollFadeIn>



            {/* Conditions Checklist Section */}
            <ScrollFadeIn>
                <div className="bg-white py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl lg:mx-0">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                什麼時候該評估舊換新？
                            </h2>
                            <p className="mt-6 text-lg leading-8 text-gray-600">
                                如果您的案場符合以下任一條件，建議立即進行專業檢測：
                            </p>
                        </div>
                        <div className="mx-auto mt-12 max-w-2xl lg:mx-0 lg:max-w-none">
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                                {revampingSignals.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="group rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-orange-50/50 hover:shadow-lg"
                                    >
                                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white transition-colors duration-300 group-hover:bg-accent">
                                            <feature.icon className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <dt className="mt-5 text-base font-bold leading-7 text-gray-950">
                                            {feature.title}
                                        </dt>
                                        <dd className="mt-3 text-sm leading-6 text-gray-600">
                                            {feature.description}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </ScrollFadeIn>

            <ScrollFadeIn>
                <RevampingProcess />
            </ScrollFadeIn>


            {/* Case Studies Section (Text) */}
            <div id="improvement-cases" className="bg-white">
                <div className="py-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        改善個案說明
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto px-6">
                        吉陽能源協助眾多業主解決案場痛點，創造資產增值。
                    </p>
                </div>
                <CaseStudyList cases={revampingCases} />
            </div>

            {/* Videos Section */}
            <VideoGrid
                videos={revampVideos}
                title="改善實例影音"
            />

            {/* Track Records Section */}
            <TrackRecordGallery
                records={revampingRecords}
                title="相關工程實績"
            />

            <ScrollFadeIn>
                <RevampingFAQ />
            </ScrollFadeIn>

            {/* Assessment Form */}
            <AssessmentForm type="revamp" />
        </div>
    );
}
