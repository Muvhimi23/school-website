import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { MEDIA } from '../data/media'
import { NEWS_ARTICLES, type NewsArticle } from '../data/newsData'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'

const CATEGORIES: ('All' | NewsArticle['category'])[] = [
  'All',
  'Academics',
  'Arts & Culture',
  'Campus Life',
  'Sports',
  'Community',
]

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsArticle['category']>('All')

  const featuredArticle = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0]
  const filteredArticles =
    selectedCategory === 'All'
      ? NEWS_ARTICLES.filter((a) => a.slug !== featuredArticle.slug)
      : NEWS_ARTICLES.filter((a) => a.category === selectedCategory)

  return (
    <div>
      <PageHeader
        eyebrow="The Aurelia Chronicle"
        title="News, Dispatches &amp; Campus Events"
        subtitle="Academic milestones, performing arts galas, sporting fixtures, and reflections from our Harare community."
        image={MEDIA.outdoorCampus.url}
        imageAlt={MEDIA.outdoorCampus.alt}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'News & Events' }]}
      />

      {/* Featured Editorial Story */}
      {selectedCategory === 'All' && (
        <section className="py-20 bg-[#F7F5EF] border-b border-[#123B32]/12">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <Link
                  to={`/news/${featuredArticle.slug}`}
                  className="group block overflow-hidden bg-[#DCE5DC] aspect-[16/10]"
                >
                  <img
                    src={MEDIA[featuredArticle.imageKey].url}
                    alt={featuredArticle.title}
                    className="h-full w-full object-cover img-zoom"
                  />
                </Link>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#525B56]">
                  <span className="bg-[#123B32] text-[#C5A46D] px-3 py-1 eyebrow text-[0.64rem]">
                    Featured Story
                  </span>
                  <span className="eyebrow text-[#C5A46D] text-[0.66rem]">
                    {featuredArticle.category}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl text-[#123B32] leading-tight">
                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    className="hover:text-[#1B5246] transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="text-base leading-relaxed text-[#525B56]">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex items-center gap-4 text-xs text-[#525B56] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#C5A46D]" />
                    {featuredArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#C5A46D]" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <div className="pt-2">
                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2.5 bg-[#123B32] text-[#F7F5EF] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1B5246] transition-colors"
                  >
                    Read Full Story
                    <ArrowRight className="h-4 w-4 text-[#C5A46D]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter & Editorial Listing */}
      <section className="py-20 lg:py-28 bg-[#F7F5EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-14" role="tablist" aria-label="Filter news by category">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors border ${
                    active
                      ? 'bg-[#123B32] text-[#F7F5EF] border-[#123B32]'
                      : 'bg-transparent text-[#252A27] border-[#123B32]/20 hover:border-[#C5A46D] hover:text-[#123B32]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <article className="group h-full flex flex-col">
                  <Link
                    to={`/news/${article.slug}`}
                    className="block overflow-hidden bg-[#DCE5DC] aspect-[4/3]"
                  >
                    <img
                      src={MEDIA[article.imageKey].url}
                      alt={article.title}
                      loading="lazy"
                      className="h-full w-full object-cover img-zoom"
                    />
                  </Link>
                  <div className="mt-5 flex items-center gap-3 text-xs text-[#525B56]">
                    <span className="eyebrow text-[#C5A46D] text-[0.66rem]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-[#123B32] group-hover:text-[#1B5246] transition-colors">
                    <Link to={`/news/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525B56] flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#123B32]/10 flex items-center justify-between">
                    <Link
                      to={`/news/${article.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#123B32] group-hover:text-[#C5A46D] transition-colors"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <span className="text-xs text-[#525B56]">{article.readTime}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
