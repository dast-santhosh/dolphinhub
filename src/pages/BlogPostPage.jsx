import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, Tag, Share2, Copy, Check, ArrowLeft } from 'lucide-react';
import { getBlogBySlug, getAllBlogs } from '../firebase/blogService';
import BlogCard from '../components/BlogCard';

const categoryColors = {
  Travel: 'bg-[#E6F1FB] text-[#185FA5]',
  Bikes:  'bg-[#FAEEDA] text-[#854F0B]',
  Tips:   'bg-[#EAF3DE] text-[#3B6D11]',
  News:   'bg-[#EEEDFE] text-[#3C3489]',
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      const data = await getBlogBySlug(slug);
      if (!data) { setLoading(false); return; }
      setBlog(data);
      // Fetch related posts
      const all = await getAllBlogs();
      setRelated(all.filter(b => b.category === data.category && b.id !== data.id).slice(0, 2));
      setLoading(false);
    };
    fetchBlog();
    window.scrollTo(0, 0);
  }, [slug]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = `Check out this post from Dolphin Hub:\n"${blog.title}"\n${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const formattedDate = blog?.createdAt?.seconds
    ? new Date(blog.createdAt.seconds * 1000).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Recently';

  if (loading) return (
    <div className="max-w-[700px] mx-auto px-5 pt-28 pb-20 animate-pulse">
      <div className="h-4 w-48 bg-slate-200 rounded mb-6"></div>
      <div className="h-[280px] bg-slate-200 rounded-2xl mb-6"></div>
      <div className="h-4 w-32 bg-slate-200 rounded mb-4"></div>
      <div className="h-9 bg-slate-200 rounded w-3/4 mb-8"></div>
      {[1,2,3,4,5].map(i=><div key={i} className="h-4 bg-slate-200 rounded mb-3 last:w-3/4"></div>)}
    </div>
  );

  if (!blog) return (
    <div className="max-w-[700px] mx-auto px-5 pt-32 pb-20 text-center">
      <p className="text-slate-500 text-lg mb-4">Post not found.</p>
      <Link to="/blogs" className="inline-flex items-center gap-2 bg-[#185FA5] text-white font-bold px-6 py-3 rounded-full hover:bg-[#0C447C] transition-colors">
        <ArrowLeft size={16}/> Back to Blog
      </Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen font-sans">
      <div className="max-w-[700px] mx-auto px-5 pt-24 pb-20">
        {/* BREADCRUMB */}
        <div className="text-[12px] text-slate-400 mb-5 flex items-center gap-1 flex-wrap">
          <Link to="/" className="hover:text-[#185FA5] transition-colors">Home</Link>
          <span>&gt;</span>
          <Link to="/blogs" className="hover:text-[#185FA5] transition-colors">Blogs</Link>
          <span>&gt;</span>
          <span className="text-slate-600 line-clamp-1">{blog.title}</span>
        </div>

        {/* COVER IMAGE */}
        <div className="w-full h-[280px] md:h-[320px] rounded-[16px] overflow-hidden mb-6 shadow-sm">
          <img
            src={blog.coverImage || '/hero-bike.png'}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* META ROW */}
        <div className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500 mb-4">
          <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] uppercase tracking-wider ${categoryColors[blog.category] || 'bg-gray-100 text-gray-700'}`}>
            {blog.category}
          </span>
          <span className="flex items-center gap-1"><Tag size={12}/> By Dolphin Hub Team</span>
          <span className="flex items-center gap-1"><Calendar size={12}/> {formattedDate}</span>
          <span className="flex items-center gap-1"><Clock size={12}/> {blog.readTime || '3 min read'}</span>
        </div>

        {/* TITLE */}
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.3, margin: '16px 0' }}>
          {blog.title}
        </h1>

        {/* CONTENT AREA */}
        <style>{`
          .prose-content p { font-size: 15px; line-height: 1.8; color: #444; margin-bottom: 16px; }
          .prose-content h2 { font-size: 20px; font-weight: 600; color: #185FA5; margin: 28px 0 12px; }
          .prose-content h3 { font-size: 17px; font-weight: 600; color: #1a1a1a; margin: 20px 0 8px; }
          .prose-content ul { padding-left: 20px; margin-bottom: 16px; }
          .prose-content li { font-size: 15px; line-height: 1.7; color: #444; margin-bottom: 6px; }
          .prose-content strong { color: #1a1a1a; }
        `}</style>
        <div
          className="prose-content mt-6"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* SHARE ROW */}
        <div className="flex items-center gap-3 mt-10 pt-6 border-t border-slate-100 flex-wrap">
          <span className="text-sm text-slate-500 font-medium">Share this post:</span>
          <button
            onClick={handleWhatsApp}
            className="flex items-center gap-2 bg-[#25D366] text-white font-bold px-5 py-2.5 rounded-full text-sm hover:bg-[#1DA851] transition-colors"
          >
            <Share2 size={15}/> WhatsApp
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 border-2 font-bold px-5 py-2.5 rounded-full text-sm transition-colors ${
              copied ? 'border-green-500 text-green-600 bg-green-50' : 'border-slate-200 text-slate-600 hover:border-slate-400'
            }`}
          >
            {copied ? <><Check size={15}/> Copied!</> : <><Copy size={15}/> Copy Link</>}
          </button>
        </div>

        {/* BOOKING CTA CARD */}
        <div className="mt-10 bg-gradient-to-r from-[#185FA5] to-[#0C447C] rounded-[16px] p-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Ready to go for a ride?</h3>
          <p className="text-white/75 text-sm mb-5">Book one of our bikes and experience it yourself.</p>
          <Link to="/book" className="inline-block bg-white text-[#185FA5] font-bold px-7 py-3 rounded-full hover:bg-gray-50 transition-colors active:scale-95">
            Book Now →
          </Link>
        </div>

        {/* RELATED POSTS */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-xl font-bold text-slate-900 mb-6">More from our blog</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {related.map(b => <BlogCard key={b.id} blog={b} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPostPage;
