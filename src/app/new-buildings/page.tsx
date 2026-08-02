import { getVideos } from "@/app/actions/videoActions";
import { getCases } from "@/app/actions/caseActions";
import { getRecords } from "@/app/actions/recordActions";
import { getArticles } from "@/app/actions/articleActions";
import { ArticleGrid } from "@/components/content/ArticleGrid";
import { VideoGrid } from "@/components/content/VideoGrid";
import { CaseStudyList } from "@/components/content/CaseStudyList";
import { TrackRecordGallery } from "@/components/content/TrackRecordGallery";
import { NewBuildingNotes } from "@/components/content/NewBuildingNotes";
import { NewBuildingValueApplications } from "@/components/content/NewBuildingValueApplications";
import { ClientLogoMarquee } from "@/components/content/ClientLogoMarquee";
import { AssessmentForm } from "@/components/forms/AssessmentForm";
import { ScrollFadeIn } from "@/components/ui/ScrollFadeIn";
import { ClipboardCheck, DraftingCompass, Droplet, HardHat, PlugZap } from "lucide-react";

export default async function NewBuildingsPage() {
    const allVideos = await getVideos();
    const allArticles = await getArticles();
    const newBuildingArticles = allArticles.filter(a => a.category === "New Buildings");

    // Fetch records dynamically
    const allRecords = await getRecords();
    const newBuildingRecords = allRecords.filter(r => r.category === "New Buildings");
    const newBuildingVideos = allVideos
        .filter(v => v.category === "New Buildings" && v.isVisible !== false);

    // Fetch cases dynamically
    const allCases = await getCases();
    const newBuildingCases = allCases.filter(c => c.category === "New Buildings");

    // Logic: 2 latest + 2 recommended. For now, we simple take first 4 filtered.
    const displayArticles = newBuildingArticles.slice(0, 4);
    const displayVideos = newBuildingVideos.slice(0, 4);
    const integrationStages = [
        {
            step: "01",
            title: "設計階段導入",
            description: "在建築配置、屋頂動線、結構載重與機電管線定案前，先把太陽能系統納入圖面討論，避免日後變成外掛設備。",
            image: "/uploads/1771557718512_IMG_5218.jpg",
            icon: DraftingCompass,
        },
        {
            step: "02",
            title: "預埋與防水整合",
            description: "配合基礎與結構工程預先處理固定點、接地與防水收邊，降低盲鑽、漏水與保固責任不清的風險。",
            image: "/uploads/1771557980066_LINE_ALBUM_空拍照_260220_1.jpg",
            icon: HardHat,
        },
        {
            step: "03",
            title: "太陽能屋頂施工",
            description: "依照建築節點完成支架、模組、走線與設備安裝，讓遮雨、隔熱、發電與外觀一併完成。",
            image: "/uploads/1771557972660_LINE_ALBUM_A區免雜竣工圖_260220_2.jpg",
            icon: PlugZap,
        },
        {
            step: "04",
            title: "完工驗收與維運",
            description: "完成系統測試、併聯驗收與監控設定，後續以維護報告持續追蹤發電表現與案場狀況。",
            image: "/uploads/LINE_ALBUM_忠孝國小空拍_250710_2.jpg",
            icon: ClipboardCheck,
        },
    ];

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-primary px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
                <div className="absolute inset-0 -z-20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/uploads/1771557980066_LINE_ALBUM_空拍照_260220_1.jpg"
                        alt="新建物屋頂太陽能空拍"
                        className="h-full w-full object-cover animate-hero-slow-zoom"
                    />
                </div>
                <div className="absolute inset-0 -z-10 bg-primary/45"></div>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/50 to-primary/10"></div>
                <div className="mx-auto max-w-7xl">
                    <div className="max-w-3xl py-6 text-left sm:py-10 lg:py-14">
                        <p className="text-base font-semibold leading-7 text-accent">新建物太陽能屋頂</p>
                        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                            新建物太陽能解決方案
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
                            從建築設計階段導入光電思維，打造美觀、節能、合規的現代化綠建築。
                            我們協助建築師、起造人與營造商，實現建築與能源的完美結合。
                        </p>
                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <a
                                href="#assessment-form"
                                className="rounded-md bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-yellow-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                            >
                                立即免費評估
                            </a>
                            <a href="#cases" className="text-sm font-semibold leading-6 text-white hover:text-accent transition-colors">
                                查看成功案例 <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Risks Section */}
            <div className="bg-white py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <ScrollFadeIn className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-accent">為什麼需要前期規劃？</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            新建物若不先規劃會遇到哪些問題？
                        </p>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            太陽能系統不應是建築的「外掛」，而是建築的一部分。提前規劃能避免許多後續衍生的工程風險與責任歸屬問題。
                        </p>
                    </ScrollFadeIn>
                    <ScrollFadeIn className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl" delay={0.08}>
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                            {[
                                {
                                    name: '盲鑽風險',
                                    description: '後續施工可能面臨鑽孔風險，若不慎鑽到管線（水管、電管），將造成難以修復的損害，是建商與屋主最不願見到的情況。',
                                    icon: (
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                                        </svg>
                                    ),
                                },
                                {
                                    name: '防水責任的釐清',
                                    description: '若完工後才安裝太陽能，防水層一旦被太陽能廠商鑽開，原建商通常會宣告該區域失去防水保固。提前規劃能統一保固窗口，保障屋主權益。',
                                    icon: <Droplet className="h-6 w-6 text-white" aria-hidden="true" />,
                                },
                                {
                                    name: '接地值的科學性',
                                    description: '接地不是隨便插根棒子。在基礎工程時，利用結構鋼筋作為自然接地體，能達到標準歐姆值，效果遠優於事後施工，確保系統安全。',
                                    icon: (
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                                        </svg>
                                    ),
                                },
                                {
                                    name: '建築美學即房價',
                                    description: '變流器掛門口、明管滿天飛會拉低建物「檔次」。預先規劃能將能源設備視為建築設計的一部分，讓太陽能成為加分項而非礙眼的附屬品。',
                                    icon: (
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                                        </svg>
                                    ),
                                },
                            ].map((feature) => (
                                <div key={feature.name} className="relative pl-16">
                                    <dt className="text-base font-semibold leading-7 text-gray-900">
                                        <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                            {feature.icon}
                                        </div>
                                        {feature.name}
                                    </dt>
                                    <dd className="mt-2 text-base leading-7 text-gray-600">{feature.description}</dd>
                                </div>
                            ))}
                        </dl>
                    </ScrollFadeIn>

                    <div className="mx-auto mt-20 max-w-6xl">
                        <div className="max-w-3xl">
                            <ScrollFadeIn>
                                <h3 className="text-base font-semibold leading-7 text-accent">新建物太陽能屋頂</h3>
                                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                    新建物太陽能導入階段流程
                                </p>
                                <p className="mt-6 text-lg leading-8 text-gray-600">
                                    吉陽能源從建物設計初期就進場協作，把太陽能電廠、防水、接地、結構與維運一起規劃，讓光電系統成為建築的一部分。
                                </p>
                            </ScrollFadeIn>
                        </div>

                        <div className="mt-10 grid gap-6 md:grid-cols-2">
                            {integrationStages.map((stage, index) => (
                                <ScrollFadeIn
                                    key={stage.step}
                                    className="group grid overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl sm:grid-cols-[0.9fr_1.1fr]"
                                    delay={index * 0.06}
                                >
                                    <div className="aspect-[4/3] overflow-hidden bg-gray-100 sm:aspect-auto">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={stage.image}
                                            alt={stage.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white transition-colors duration-300 group-hover:bg-accent">
                                                <stage.icon className="h-5 w-5" />
                                            </div>
                                            <span className="text-sm font-semibold text-accent transition-transform duration-300 group-hover:translate-x-1">{stage.step}</span>
                                        </div>
                                        <h4 className="mt-5 text-xl font-bold text-gray-900">{stage.title}</h4>
                                        <p className="mt-3 text-base leading-7 text-gray-600">{stage.description}</p>
                                    </div>
                                </ScrollFadeIn>
                            ))}
                        </div>
                    </div>
                    <ScrollFadeIn>
                        <NewBuildingNotes />
                    </ScrollFadeIn>
                    <ScrollFadeIn>
                        <NewBuildingValueApplications />
                    </ScrollFadeIn>
                </div>
            </div>

            {/* Articles Section */}
            <ScrollFadeIn>
                <ArticleGrid
                    articles={displayArticles}
                    title="新建物相關專欄"
                    className="bg-white"
                />
            </ScrollFadeIn>

            {/* Videos Section */}
            <ScrollFadeIn>
                <VideoGrid
                    videos={displayVideos}
                    title="影音介紹"
                />
            </ScrollFadeIn>

            {/* Clients Section */}
            <ScrollFadeIn>
                <ClientLogoMarquee />
            </ScrollFadeIn>

            {/* Case Studies Section */}
            <ScrollFadeIn id="cases">
                <div className="py-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        精選個案說明
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto px-6">
                        每個個案都有其獨特性，我們致力於針對客戶需求客製化設計。
                    </p>
                </div>
                <CaseStudyList cases={newBuildingCases} />
            </ScrollFadeIn>

            {/* Track Records Section */}
            <ScrollFadeIn>
                <TrackRecordGallery
                    records={newBuildingRecords}
                    title="相關工程實績"
                />
            </ScrollFadeIn>

            {/* Assessment Form */}
            <ScrollFadeIn>
                <AssessmentForm type="new" />
            </ScrollFadeIn>
        </div>
    );
}
