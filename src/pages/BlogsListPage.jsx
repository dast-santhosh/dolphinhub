import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getAllBlogs } from '../firebase/blogService';
import BlogCard from '../components/BlogCard';

const BlogsListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Travel', 'Bikes', 'Tips', 'News'];

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      const fetchedBlogs = await getAllBlogs();
      setBlogs(fetchedBlogs);
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = activeCategory === 'All' 
    ? blogs 
    : blogs.filter(b => b.category === activeCategory);

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* SECTION 1 — HERO */}
      <section className="bg-gradient-to-br from-[#0a1628] to-[#185FA5] py-[80px] px-5 text-center mt-[70px] md:mt-[80px]">
        <div className="max-w-[860px] mx-auto">
          <div className="text-white/50 text-sm font-medium mb-4 tracking-wide">
            <Link to="/" className="hover:text-white transition-colors">Home</Link> &gt; Blogs
          </div>
          <h1 className="text-[36px] font-bold text-white leading-tight mb-4 drop-shadow-md">
            Ride Stories & Tips
          </h1>
          <p className="text-[16px] text-white/70 max-w-lg mx-auto leading-relaxed">
            Guides, routes, and everything two-wheeler.
          </p>
        </div>
      </section>

      <div className="max-w-[860px] mx-auto px-5 pb-20">
        {/* SECTION 2 — CATEGORY FILTER PILLS */}
        <section className="mt-8 mb-10">
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors border-2 ${
                  activeCategory === cat 
                    ? 'bg-[#185FA5] border-[#185FA5] text-white shadow-sm' 
                    : 'bg-white border-[#185FA5]/20 text-[#185FA5] hover:border-[#185FA5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 3 — BLOG GRID */}
        <section className="mb-20">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 h-[380px] animate-pulse">
                  <div className="h-[180px] bg-slate-200"></div>
                  <div className="p-5">
                    <div className="h-5 bg-slate-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-slate-200 rounded w-5/6 mb-6"></div>
                    <div className="flex justify-between mb-4">
                      <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                      <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                    </div>
                    <div className="h-4 bg-slate-200 rounded w-1/3 mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredBlogs.map(blog => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-slate-500 font-medium">No blogs found in this category.</p>
              <button 
                onClick={() => setActiveCategory('All')}
                className="mt-4 text-[#185FA5] font-bold hover:underline"
              >
                View all stories
              </button>
            </div>
          )}
        </section>

        {/* SECTION 4 — NEWSLETTER STRIP */}
        <section className="bg-[#E6F1FB] rounded-2xl p-8 md:p-12 text-center shadow-sm relative overflow-hidden border border-blue-100">
          <div className="relative z-10 max-w-md mx-auto">
            <h2 className="text-[28px] font-bold text-slate-900 mb-3">Stay in the loop</h2>
            <p className="text-slate-600 text-[16px] mb-8">
              Follow us on WhatsApp for ride tips and exclusive rental offers.
            </p>
            <a 
              href="https://chat.whatsapp.com/placeholder" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-[16px] hover:shadow-lg hover:bg-[#1DA851] transition-all active:scale-95"
            >
              <MessageCircle size={20} /> Join WhatsApp Community
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogsListPage;
