import NewsDetail from "@/components/news/NewsDetail";
import { Suspense } from "react";

type NewsDetailPageProps = {
  params: Promise<{ slug: string }>;
};

const NewsDetailSlug = async ({ params }: NewsDetailPageProps) => {
  const { slug } = await params;

  return <NewsDetail slug={slug} />;
};

const NewsDetailPage = ({ params }: NewsDetailPageProps) => {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-4xl px-4 py-16">
          <div className="h-10 w-3/4 animate-pulse rounded bg-gray-200" />
          <div className="mt-8 h-96 animate-pulse rounded-xl bg-gray-100" />
        </main>
      }
    >
      <NewsDetailSlug params={params} />
    </Suspense>
  );
};

export default NewsDetailPage;
