import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  BookOpen,
  ChevronRight,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseMarkdown } from "@/lib/markdown";
import {
  getBlogAction,
  getPublishedBlogsAction,
  getPublishedCaseStudiesAction,
} from "@/actions/blog";
import ShareButton from "@/components/client/blog/ShareButton";

export const dynamic = "force-dynamic";

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const rawId = resolvedParams?.id;

  let post = null;
  let recentPosts = [];

  try {
    if (rawId) {
      const res = await getBlogAction(rawId);
      let b = res?.success && res.blog ? res.blog : null;

      if (!b) {
        const publishedRes = await getPublishedBlogsAction();
        const allBlogs =
          publishedRes?.success && Array.isArray(publishedRes.blogs)
            ? publishedRes.blogs
            : [];
        b =
          allBlogs.find(
            (item) =>
              String(item._id) === String(rawId) ||
              String(item.id) === String(rawId),
          ) || allBlogs[0];
      }

      if (b) {
        const isCaseStudy = (b.tag || "").toLowerCase() === "casestudies";
        const initials = b.author
          ? b.author
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)
          : "ST";
        const dateFormatted =
          b.publishedAt || b.createdAt
            ? new Date(b.publishedAt || b.createdAt).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                },
              )
            : "Recent";
        const tagsList = Array.isArray(b.tags) ? b.tags : [];
        const category =
          tagsList[0] || (isCaseStudy ? "Case Study" : "ServiceNow");

        post = {
          id: String(b._id || b.id),
          title: b.title,
          excerpt: b.excerpt || "",
          content: b.content || "",
          category: category,
          tags: tagsList,
          date: dateFormatted,
          readTime: "5 min read",
          author: b.author || "Soltrix Team",
          authorInitials: initials,
          gradient: "from-orange-500 to-amber-500",
          image: b.image || "",
          isCaseStudy: isCaseStudy,
        };

        const relatedRes = isCaseStudy
          ? await getPublishedCaseStudiesAction()
          : await getPublishedBlogsAction();

        const allRelated =
          relatedRes?.success && Array.isArray(relatedRes.blogs)
            ? relatedRes.blogs
            : [];

        const gradients = [
          "from-orange-500 to-amber-500",
          "from-cyan-500 to-emerald-500",
          "from-blue-500 to-indigo-500",
          "from-purple-500 to-pink-500",
          "from-teal-500 to-emerald-500",
        ];

        recentPosts = allRelated
          .filter((item) => String(item._id || item.id) !== String(post.id))
          .slice(0, 4)
          .map((item, idx) => {
            const rInitials = item.author
              ? item.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)
              : "ST";
            const rDateFormatted =
              item.publishedAt || item.createdAt
                ? new Date(
                    item.publishedAt || item.createdAt,
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  })
                : "Recent";
            const rTagsList = Array.isArray(item.tags) ? item.tags : [];
            const rCategory =
              rTagsList[0] || (isCaseStudy ? "Case Study" : "ServiceNow");

            return {
              id: String(item._id || item.id),
              title: item.title,
              excerpt: item.excerpt || "",
              category: rCategory,
              date: rDateFormatted,
              readTime: "5 min read",
              author: item.author || "Soltrix Team",
              authorInitials: rInitials,
              gradient: gradients[idx % gradients.length],
              image: item.image || "",
            };
          });
      }
    }
  } catch (err) {
    console.error("Error fetching blog post details on server:", err);
  }

  if (!post) {
    return (
      <div className="flex-1 bg-white dark:bg-zinc-950 min-h-screen flex flex-col items-center justify-center p-8 text-center">
        <BookOpen className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mb-4" />
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
          Article Not Found
        </h2>
        <p className="text-zinc-500 mb-6 max-w-md">
          The requested article could not be located in the database.
        </p>
        <Link href="/blog">
          <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6">
            Back to All Articles
          </Button>
        </Link>
      </div>
    );
  }

  const htmlContent = parseMarkdown(post.content);

  return (
    <div className="flex-1 bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      <section className="relative pt-28 pb-20 bg-gradient-to-b from-zinc-50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950 border-b border-zinc-150 dark:border-zinc-900">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)]" />

        <div className="mx-auto  px-8 sm:px-10 lg:px-14 relative z-10">
          {/* Back button */}
          <Link
            href={post.isCaseStudy ? "/news" : "/blog"}
            className="inline-flex items-center gap-2 font-bold uppercase text-xs tracking-wider text-zinc-500 hover:text-orange-500 transition-colors mb-8 cursor-pointer group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>
              {post.isCaseStudy
                ? "Back to Case Studies"
                : "Back to All Articles"}
            </span>
          </Link>

          {/* Main Grid: Content + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Main Article Column (8 Cols) */}
            <article className="lg:col-span-8">
              {/* Category Badge & Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-orange-100/80 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300 border border-orange-200/50 dark:border-orange-900/50">
                  {post.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                  <Calendar className="h-3.5 w-3.5 text-orange-500" />
                  <span>{post.date}</span>
                </div>
                <span className="text-zinc-300 dark:text-zinc-700">•</span>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
                  <Clock className="h-3.5 w-3.5 text-amber-500" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase leading-[1.15] tracking-tight mb-6">
                {post.title}
              </h1>

              {/* Author Block Header */}
              <div className="flex items-center justify-between border-y border-zinc-200/80 dark:border-zinc-800/80 py-5 mb-8">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${post.gradient} flex items-center justify-center text-white text-base font-bold shadow-md`}
                  >
                    {post.authorInitials}
                  </div>
                  <div>
                    <h5 className="font-bold text-zinc-900 dark:text-white leading-none text-sm">
                      {post.author}
                    </h5>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Soltrix Architecture Advisor
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ShareButton title={post.title} postId={post.id} />
                </div>
              </div>

              {/* Editorial Cover Image */}
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xl bg-zinc-100 dark:bg-zinc-900 group">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    unoptimized={post.image.startsWith("http")}
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <>
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${post.gradient} opacity-90`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white/10 select-none z-1">
                      <BookOpen className="h-36 w-36" />
                    </div>
                  </>
                )}
              </div>

              {/* Main Article Content (Markdown formatted) */}
              <div
                className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-black prose-headings:uppercase prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-zinc-655 dark:prose-p:text-zinc-350 prose-p:leading-relaxed prose-p:mb-6 prose-blockquote:border-l-4 prose-blockquote:border-orange-500 prose-blockquote:bg-orange-500/5 prose-blockquote:py-2 prose-blockquote:px-5 prose-blockquote:rounded-r-xl prose-blockquote:italic prose-blockquote:font-semibold prose-blockquote:my-8 text-zinc-850 dark:text-zinc-200"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />

              {/* Tags Section if present */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-12 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 mr-2">
                    Tags:
                  </span>
                  {post.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Bottom Navigation CTA */}
              <div className="mt-14 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link href={post.isCaseStudy ? "/news" : "/blog"}>
                  <Button
                    variant="outline"
                    className="rounded-xl px-5 py-2.5 font-bold uppercase tracking-wider text-xs gap-2 border-zinc-200 dark:border-zinc-800 hover:border-orange-500/50 hover:text-orange-500 transition-all"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>
                      {post.isCaseStudy
                        ? "Back to Case Studies"
                        : "Back to All Posts"}
                    </span>
                  </Button>
                </Link>

                <Link href="/contact">
                  <Button className="bg-orange-600 hover:bg-orange-500 text-white rounded-xl px-6 py-2.5 font-bold uppercase tracking-wider text-xs gap-2 shadow-lg shadow-orange-500/20 hover:scale-102 transition-all">
                    <span>Discuss Your Project</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </article>

            {/* Right Sidebar Column (4 Cols) */}
            <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">
              {/* Recent Articles Widget */}
              <div className="rounded-3xl bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 p-6 shadow-sm backdrop-blur-sm">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <h3 className="font-black text-base uppercase text-zinc-900 dark:text-white tracking-wide">
                      {post.isCaseStudy
                        ? "Recent Case Studies"
                        : "Recent Articles"}
                    </h3>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    Latest
                  </span>
                </div>

                {recentPosts.length > 0 ? (
                  <div className="space-y-4">
                    {recentPosts.map((rPost) => (
                      <Link
                        key={rPost.id}
                        href={`/blog/${rPost.id}`}
                        className="group flex gap-3.5 p-2.5 rounded-2xl hover:bg-white dark:hover:bg-zinc-800/80 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700/60 transition-all duration-300 shadow-xs hover:shadow-md"
                      >
                        {/* Article Thumbnail */}
                        <div className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden shrink-0 bg-zinc-200 dark:bg-zinc-800">
                          {rPost.image ? (
                            <Image
                              src={rPost.image}
                              alt={rPost.title}
                              fill
                              sizes="80px"
                              unoptimized={rPost.image.startsWith("http")}
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          ) : (
                            <div
                              className={`w-full h-full bg-gradient-to-tr ${rPost.gradient} flex items-center justify-center text-white font-bold text-xs`}
                            >
                              {rPost.authorInitials}
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-center min-w-0 flex-1">
                          <span className="text-[10px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
                            {rPost.category}
                          </span>
                          <h4 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors line-clamp-2 leading-snug">
                            {rPost.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-orange-500" />
                              {rPost.date}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-400">
                    {post.isCaseStudy
                      ? "No other recent case studies found."
                      : "No other recent articles found."}
                  </p>
                )}

                {/* View All Articles Link */}
                <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                  <Link
                    href={post.isCaseStudy ? "/news" : "/blog"}
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-zinc-100 hover:bg-orange-50 dark:bg-zinc-800 dark:hover:bg-orange-950/30 text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>
                      {post.isCaseStudy
                        ? "Explore Case Studies"
                        : "Explore All Blogs"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Consultation / Advisory CTA Widget */}
              <div className="relative rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 text-white p-6 shadow-xl border border-zinc-800/80 overflow-hidden group">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl group-hover:bg-orange-500/35 transition-all duration-500" />

                <div className="relative z-10 space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                    <Sparkles className="h-3 w-3" />
                    Expert ServiceNow Advisory
                  </span>

                  <h4 className="text-lg font-bold text-white leading-tight">
                    Transform Your Enterprise Workflows
                  </h4>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Have complex ServiceNow questions or looking for
                    implementation best practices? Talk to our certified
                    architects.
                  </p>

                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Book Free Strategy Call</span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
