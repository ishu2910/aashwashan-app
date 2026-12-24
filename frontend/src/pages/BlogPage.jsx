
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Search, Bell, Leaf } from 'lucide-react';
import axios from 'axios';
import { mentalHealthArticles, newsCategories } from '../data/blogArticles';
import SEO from '@/components/SEO';

const API_URL = 'https://aashwashan-app-1.onrender.com';
const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200&q=85';

const formatDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Updates');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleArticles, setVisibleArticles] = useState(12);
  const [dbArticles, setDbArticles] = useState([]);

  useEffect(() => {
    let active = true;

    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/blogs?limit=100`);
        const rows = Array.isArray(response.data)
          ? response.data
          : response.data?.blogs || [];

        const mapped = rows.map((blog) => ({
          id: blog.slug || blog.id,
          slug: blog.slug,
          title: blog.title,
          excerpt: blog.excerpt || '',
          category: blog.category || 'Mental Health',
          date: blog.source_published_at || blog.published_at,
          readTime: blog.read_time || '5 min read',
          source: blog.source_name || blog.author_name || 'Aashwashan',
          image: blog.featured_image || FALLBACK_IMAGE,
          isFromDB: true,
        }));

        if (active) setDbArticles(mapped);
      } catch (error) {
        console.error('Failed to fetch published blogs:', error);
      }
    };

    fetchBlogs();

    return () => {
      active = false;
    };
  }, []);

  const allArticles = useMemo(() => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    const validArticles = [...dbArticles, ...mentalHealthArticles]
      .filter((article) => {
        if (!article.title || !article.date) return false;

        const parsedDate = new Date(article.date);
        return !Number.isNaN(parsedDate.getTime()) && parsedDate <= today;
      });

    const seen = new Set();

    return validArticles
      .filter((article) => {
        const key = String(
          article.slug || article.id || article.title || ''
        ).toLowerCase();

        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [dbArticles]);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Updates' ||
        (article.category || '').toLowerCase() ===
          selectedCategory.toLowerCase();

      const searchableText = [
        article.title,
        article.excerpt,
        article.category,
        article.source,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [allArticles, searchQuery, selectedCategory]);

  const featuredArticle = filteredArticles[0];
  const latestArticles = filteredArticles.slice(1, visibleArticles + 1);

  const categories = newsCategories?.length
    ? newsCategories
    : [{ name: 'All Updates' }];

  const getDate = (article) =>
    article.date ? formatDate(article.date) : '';

  const articlePath = (article) =>
    `/blog/${article.isFromDB ? article.slug : article.slug || article.id}`;

  return (
    <>
      <SEO
        title="Aashwashan Times | Mental Health, People & Well-being"
        description="The latest mental health news, research, people, well-being and society updates from India and around the world."
        keywords="Aashwashan Times, mental health news, wellbeing, research, workplace wellness, India"
        url="https://aashwashan.com/blog"
      />

      <main
        className="min-h-screen bg-[#fffefa] text-[#17251f]"
        data-testid="blog-page"
      >
        {/* Newspaper masthead */}
        <section className="mx-auto max-w-[1440px] px-5 pb-5 pt-7 sm:px-8 lg:px-10">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px flex-1 bg-[#b8c8c0] sm:block" />

            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <h1 className="font-serif text-4xl font-bold tracking-[0.025em] text-[#123d2c] sm:text-5xl lg:text-6xl">
                  AASHWASHAN{' '}
                  <span className="text-[#078d7e]">TIMES</span>
                </h1>

                <Leaf className="hidden -ml-2 -mt-7 h-7 w-7 -rotate-12 text-[#078d7e] sm:block" />
              </div>

              <p className="mt-2 text-[10px] font-semibold tracking-[0.28em] text-slate-600 sm:text-xs sm:tracking-[0.34em]">
                MENTAL HEALTH
                <span className="px-2 text-[#078d7e]">•</span>
                PEOPLE
                <span className="px-2 text-[#078d7e]">•</span>
                WELL-BEING
                <span className="px-2 text-[#078d7e]">•</span>
                SOCIETY
              </p>
            </div>

            <span className="hidden h-px flex-1 bg-[#b8c8c0] sm:block" />
          </div>
        </section>

        {/* Featured story */}
        {featuredArticle && (
          <section className="mx-auto grid max-w-[1440px] gap-6 px-5 pb-7 sm:px-8 lg:grid-cols-[1.35fr_1fr_0.72fr] lg:items-stretch lg:px-10">
            <Link
              to={articlePath(featuredArticle)}
              className="group relative min-h-[250px] overflow-hidden rounded-xl bg-[#e7eee9] sm:min-h-[310px]"
              aria-label={`Read featured story: ${featuredArticle.title}`}
            >
              <img
                src={featuredArticle.image || FALLBACK_IMAGE}
                alt={featuredArticle.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
              />

              <span className="absolute left-5 top-5 rounded-full bg-[#078d7e] px-4 py-1.5 text-xs font-bold text-white">
                {featuredArticle.category || 'Mental Health'}
              </span>
            </Link>

            <div className="flex flex-col justify-center py-1 lg:px-1">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#078d7e]">
                Featured Story
              </p>

              <Link to={articlePath(featuredArticle)} className="group">
                <h2 className="font-serif text-3xl font-bold leading-[1.08] text-[#111b16] transition-colors group-hover:text-[#078d7e] sm:text-[2.1rem]">
                  {featuredArticle.title}
                </h2>
              </Link>

              <p className="mt-4 line-clamp-4 text-[15px] leading-6 text-slate-600">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="font-semibold text-[#b43a20]">
                  {featuredArticle.source || 'Aashwashan'}
                </span>

                {getDate(featuredArticle) && (
                  <>
                    <span className="text-slate-300">|</span>
                    <span>{getDate(featuredArticle)}</span>
                  </>
                )}

                <span className="text-slate-300">|</span>
                <span>{featuredArticle.readTime || '5 min read'}</span>
              </div>
            </div>

            <aside className="relative flex flex-col justify-center overflow-hidden rounded-xl bg-[#eef7f2] p-7">
              <Leaf className="absolute -right-1 -top-2 h-16 w-16 rotate-45 text-[#b5d6c5]" />

              <p className="relative font-serif text-2xl font-bold leading-tight text-[#123d2c]">
                Stay Informed.
                <br />
                Stay Mentally Well.
              </p>

              <p className="relative mt-4 max-w-xs text-sm leading-6 text-slate-600">
                Thoughtful updates on mental health, research, people and the
                world around us.
              </p>

              <a
                href="#latest-stories"
                className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#078d7e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#067568]"
              >
                <Bell className="h-4 w-4" />
                Explore Latest Stories
              </a>
            </aside>
          </section>
        )}

        {/* Search and categories */}
        <section className="border-y border-[#e6ebe7] bg-white">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
            <label className="relative block w-full lg:max-w-[440px]">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                type="search"
                placeholder="Search articles, topics, or research..."
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setVisibleArticles(12);
                }}
                className="w-full rounded-full border border-[#dce5df] bg-white py-3 pl-12 pr-5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#078d7e] focus:ring-4 focus:ring-[#078d7e]/10"
                data-testid="blog-search-input"
              />
            </label>

            <div className="flex flex-1 flex-wrap items-center justify-start gap-2 lg:justify-end">
              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category.name);
                    setVisibleArticles(12);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selectedCategory === category.name
                      ? 'bg-[#078d7e] text-white shadow-sm'
                      : 'bg-[#f1f3f2] text-slate-700 hover:bg-[#e4eeea] hover:text-[#087e71]'
                  }`}
                  data-testid={`blog-category-${category.name
                    .toLowerCase()
                    .replace(/\s+/g, '-')}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Latest stories */}
        <section
          id="latest-stories"
          className="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-10"
        >
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#078d7e]">
                The latest from Aashwashan Times
              </p>

              <h2 className="font-serif text-3xl font-bold text-[#111b16] sm:text-4xl">
                Latest Stories
              </h2>
            </div>

            <span className="hidden pb-1 text-sm font-semibold text-[#078d7e] sm:inline">
              {filteredArticles.length} Articles
            </span>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#cbd8d0] bg-white px-6 py-16 text-center">
              <Search className="mx-auto mb-3 h-8 w-8 text-slate-400" />

              <h3 className="font-serif text-xl font-bold text-slate-800">
                No stories found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another search term or choose a different category.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {latestArticles.map((article) => (
                  <Link
                    to={articlePath(article)}
                    key={`${article.isFromDB ? 'db-' : 'static-'}${article.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e8ece9] bg-white shadow-[0_2px_12px_rgba(20,50,35,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,50,35,0.10)]"
                    data-testid={`blog-article-${article.id}`}
                  >
                    <div className="relative h-48 overflow-hidden bg-[#edf2ee]">
                      <img
                        src={article.image || FALLBACK_IMAGE}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(event) => {
                          event.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />

                      <span className="absolute left-4 top-4 rounded-full bg-[#078d7e] px-3 py-1 text-[11px] font-bold text-white">
                        {article.category || 'Mental Health'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-serif text-xl font-bold leading-tight text-[#14231b] transition-colors group-hover:text-[#078d7e]">
                        {article.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                        {article.excerpt}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#edf0ed] pt-3 text-xs text-slate-500">
                        <span className="font-semibold text-[#b43a20]">
                          {article.source || 'Aashwashan'}
                        </span>

                        {getDate(article) && (
                          <>
                            <span className="text-slate-300">|</span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {getDate(article)}
                            </span>
                          </>
                        )}

                        <span className="text-slate-300">|</span>

                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {article.readTime || '5 min read'}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {filteredArticles.length > visibleArticles + 1 && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleArticles((count) => count + 8)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#078d7e] px-7 py-3 text-sm font-semibold text-[#078d7e] transition hover:bg-[#078d7e] hover:text-white"
                    data-testid="blog-load-more"
                  >
                    Load More Stories
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Closing callout */}
        <section className="border-t border-[#e6ebe7] bg-[#f1f7f3]">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#078d7e]">
                Aashwashan
              </p>

              <h2 className="mt-1 font-serif text-2xl font-bold text-[#123d2c]">
                Better conversations. Healthier lives.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Explore perspectives and practical resources for mental health
                and well-being.
              </p>
            </div>

            <Link
              to="/team"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#078d7e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#067568]"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
};

export default BlogPage;

