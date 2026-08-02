import { getArticles } from "@/app/actions/articleActions";
import { KnowledgeFeed } from "@/components/content/KnowledgeFeed";

export const dynamic = 'force-dynamic';

export default async function KnowledgePage() {
    const articles = await getArticles();

    return (
        <div className="bg-white">
            <div className="relative isolate overflow-hidden bg-primary px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
                <div className="absolute inset-0 -z-20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/images/knowledge/banner.jpg"
                        alt="知識分享太陽能文章封面"
                        className="h-full w-full object-cover animate-hero-slow-zoom"
                    />
                </div>
                <div className="absolute inset-0 -z-10 bg-primary/45"></div>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/50 to-primary/10"></div>
                <div className="mx-auto max-w-7xl">
                    <div className="max-w-3xl py-6 text-left sm:py-10 lg:py-14">
                        <p className="text-base font-semibold leading-7 text-accent">Knowledge</p>
                        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                        綠能知識庫
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
                            這裡匯集了關於太陽能法規、技術趨勢、補助政策的最新資訊。
                            讓您在決策前，擁有最充分的知識後盾。
                        </p>
                    </div>
                </div>
            </div>

            <KnowledgeFeed articles={articles} />
        </div>
    );
}
