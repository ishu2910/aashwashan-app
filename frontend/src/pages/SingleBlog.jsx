import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ExternalLink, Share2 } from 'lucide-react';
import axios from 'axios';
import { mentalHealthArticles } from '../data/blogArticles';
import SEO from '../components/SEO';

const API_URL = "https://aashwashan-app-1.onrender.com";

const formatDate = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
};

const SingleBlog = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setNotFound(false);
      // 1) Try DB: treat slug as a real slug string
      try {
        const res = await axios.get(`${API_URL}/api/blogs/${slug}`);
        if (!cancelled) {
          const b = res.data;
          setArticle({
            id: b.slug,
            title: b.title,
            excerpt: b.excerpt || '',
            content: b.content,
            category: b.category || 'Mental Health',
            date: formatDate(b.published_at || b.created_at),
            readTime: '5 min',
            source: b.author_name || 'Aashwashan',
            image: b.featured_image || 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200',
            isFromDB: true,
          });
          setLoading(false);
          return;
        }
      } catch (err) {
        // fall through to static fallback
      }

      // 2) Fall back to static articles by numeric id
      const numericId = parseInt(slug, 10);
      const staticArticle = mentalHealthArticles.find((a) => a.id === numericId);
      if (!cancelled) {
        if (staticArticle) setArticle(staticArticle);
        else setNotFound(true);
        setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading article...</p>
        </div>
      </div>
    );
  }

  if (notFound || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50" data-testid="blog-not-found">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Article Not Found</h3>
          <p className="text-gray-600 mb-6">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="text-teal-600 hover:underline font-medium" data-testid="back-to-blog-link">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = mentalHealthArticles
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);
  const moreRelated = relatedArticles.length < 3 
    ? [...relatedArticles, ...mentalHealthArticles.filter(a => a.id !== article.id && !relatedArticles.includes(a)).slice(0, 3 - relatedArticles.length)]
    : relatedArticles;

  return (
    <>
      <SEO
  title={`${article.title} | Aashwashan`}
  description={article.excerpt}
  keywords={`${article.category}, mental health, Aashwashan`}
  url={`https://aashwashan.com/blog/${slug}`}
  image={article.image}
  articleSchema={{
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: article.source || "Aashwashan",
    },
    publisher: {
      "@type": "Organization",
      name: "Aashwashan",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/qqjn11uq/image/upload/v1784209957/logo_h9mmmb.jpg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://aashwashan.com/blog/${slug}`,
    },
  }}
/>
      <div className="min-h-screen bg-white" data-testid="single-blog-page">
      {/* Hero / Header */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 pt-8 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link 
              to="/blog" 
              className="inline-flex items-center text-teal-600 hover:text-teal-800 font-medium mb-8 transition-colors"
              data-testid="single-blog-back"
            >
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Articles
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="bg-teal-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                {article.category}
              </span>
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <Clock className="w-4 h-4" /> {article.readTime} read
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight" data-testid="single-blog-title">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {article.date}
              </span>
              <span className="flex items-center gap-2 text-teal-600 font-medium">
                <ExternalLink className="w-4 h-4" /> {article.isFromDB ? 'By' : 'Source'}: {article.source}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-lg"
              data-testid="single-blog-image"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {/* Lead / Excerpt */}
              {article.excerpt && (
                <p className="text-xl text-gray-700 leading-relaxed mb-8 font-medium border-l-4 border-teal-500 pl-6">
                  {article.excerpt}
                </p>
              )}

              {/* Article Body */}
              {article.isFromDB && article.content ? (
                <div className="space-y-6 text-gray-700 leading-relaxed whitespace-pre-wrap text-lg" data-testid="single-blog-content">
                  {article.content}
                </div>
              ) : (
                <ArticleContent article={article} />
              )}

              {/* Source Attribution */}
              <div className="mt-10 p-6 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-sm text-gray-500">
                  <strong>{article.isFromDB ? 'Author' : 'Source'}:</strong> {article.source} &bull; Published: {article.date}
                </p>
                {!article.isFromDB && (
                  <p className="text-xs text-gray-400 mt-2">
                    This article is curated and summarized by Aashwashan for educational purposes. 
                    For the full original article, please visit the original source.
                  </p>
                )}
              </div>
            </div>

            {/* Share & Actions */}
            <div className="mt-10 pt-8 border-t border-gray-200 flex items-center justify-between">
              <h3 className="font-bold text-gray-800">Share this article</h3>
              <div className="flex gap-3">
                <button 
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: article.title, url: window.location.href });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                    }
                  }}
                  className="w-10 h-10 bg-teal-500 text-white rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors"
                  data-testid="share-article-btn"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 p-8 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl border border-teal-100">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Need someone to talk to?</h3>
              <p className="text-gray-600 mb-4">
                If this article resonated with you, our team of licensed psychologists is here to help. 
                We can help you find a time that works for you.
              </p>
              <Link 
                to="/team"
                className="inline-block bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
                data-testid="blog-cta-book-session"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {moreRelated.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Related Articles</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {moreRelated.map((relatedPost) => (
                  <Link 
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.id}`}
                    className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group"
                    data-testid={`related-article-${relatedPost.id}`}
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={relatedPost.image} 
                        alt={relatedPost.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className="inline-block bg-teal-50 text-teal-600 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        {relatedPost.category}
                      </span>
                      <h4 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors">
                        {relatedPost.title}
                      </h4>
                      <p className="text-sm text-gray-500">{relatedPost.date} &bull; {relatedPost.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
      </>
  );
};


const ArticleContent = ({ article }) => {
  return (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      {article.excerpt ? (
        <p className="text-lg leading-8">{article.excerpt}</p>
      ) : (
        <p>Full article content is currently unavailable.</p>
      )}

      <p className="text-sm text-gray-500 border-t pt-4">
        This page provides a short preview. Please visit the cited source
        for the original publication, where a source link is available.
      </p>
    </div>
  );
};

export default SingleBlog;
