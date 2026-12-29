import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react'
import { MEDIA } from '../data/media'
import { NEWS_ARTICLES } from '../data/newsData'

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = NEWS_ARTICLES.find((a) => a.slug === slug)

  if (!article) {
    return (
      <section className="py-32 bg-[#F7F5EF] text-center px-6">
        <span className="eyebrow text-[#C5A46D]">The Aurelia Chronicle</span>
        <h1 className="mt-4 font-display text-4xl text-[#123B32]">Article Not Found</h1>
        <p className="mt-4 text-base text-[#525B56]">
          The story you are looking for may have moved or been archived.
        </p>
        <Link
          to="/news"
          className="mt-8 inline-flex items-center gap-2 bg-[#123B32] text-[#F7F5EF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246]"
        >
          <ArrowLeft className="h-4 w-4 text-[#C5A46D]" />
          Return to News &amp; Events
        </Link>
      </section>
    )
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <article className="bg-[#F7F5EF]">
      {/* Editorial Article Header */}
      <header className="bg-[#123B32] text-[#F7F5EF] pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#DCE5DC]/80 hover:text-[#C5A46D] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C5A46D]" />
            Back to News &amp; Events
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#DCE5DC]/80 mb-5">
            <span className="eyebrow text-[#C5A46D]">{article.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#C5A46D]" />
              {article.date}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C5A46D]" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl leading-[1.1] text-[#F7F5EF]">
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#DCE5DC]/90">
            {article.excerpt}
          </p>

          <div className="mt-8 pt-6 border-t border-[#F7F5EF]/15 flex items-center gap-3 text-xs text-[#DCE5DC]/80">
            <User className="h-4 w-4 text-[#C5A46D]" />
            <span className="font-semibold text-[#F7F5EF]">{article.author}</span>
            <span>&mdash; {article.authorRole}</span>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="mx-auto max-w-5xl px-6 lg:px-10 -mt-10 lg:-mt-14">
        <div className="overflow-hidden bg-[#DCE5DC] aspect-[16/9] shadow-xl">
          <img
            src={MEDIA[article.imageKey].url}
            alt={article.title}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
      <div className="mx-auto max-w-3xl px-6 lg:px-10 py-16 lg:py-24 space-y-7 text-base sm:text-[1.08rem] leading-[1.9] text-[#252A27]">
        {article.content.map((paragraph, idx) => (
          <div key={idx}>
            <p>{paragraph}</p>
            {idx === 1 && (
              <blockquote className="my-10 border-l-2 border-[#C5A46D] pl-6 py-2">
                <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-snug text-[#123B32]">
                  “{article.pullQuote}”
                </p>
              </blockquote>
            )}
          </div>
        ))}
      </div>

      {/* Related Stories */}
      <section className="py-20 bg-[#EFECE3] border-t border-[#123B32]/12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow text-[#C5A46D]">Continue Reading</span>
              <h2 className="mt-2 font-display text-3xl text-[#123B32]">
                Related Dispatches
              </h2>
            </div>
            <Link
              to="/news"
              className="text-xs font-semibold tracking-[0.16em] uppercase text-[#123B32] hover:text-[#C5A46D] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <div key={item.slug} className="group bg-[#F7F5EF] border border-[#123B32]/10 flex flex-col">
                <Link
                  to={`/news/${item.slug}`}
                  className="block overflow-hidden bg-[#DCE5DC] aspect-[4/3]"
                >
                  <img
                    src={MEDIA[item.imageKey].url}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover img-zoom"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="eyebrow text-[#C5A46D] text-[0.64rem]">
                    {item.category} &middot; {item.date}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-[#123B32] leading-snug group-hover:text-[#1B5246]">
                    <Link to={`/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <div className="mt-auto pt-4">
                    <Link
                      to={`/news/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#123B32] group-hover:text-[#C5A46D]"
                    >
                      Read More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
