import { useState, useEffect } from 'react';
import { getAllBlogs, addBlog, deleteBlog } from '../firebase/blogService';
import { Plus, Trash2, X, Database } from 'lucide-react';
import CloudinaryImageUpload from './CloudinaryImageUpload';
import { seedBlogs } from '../utils/seedData';

const CATEGORIES = ['Travel', 'Bikes', 'Tips', 'News'];

const categoryColors = {
  Travel: 'bg-[#E6F1FB] text-[#185FA5]',
  Bikes:  'bg-[#FAEEDA] text-[#854F0B]',
  Tips:   'bg-[#EAF3DE] text-[#3B6D11]',
  News:   'bg-[#EEEDFE] text-[#3C3489]',
};

const emptyForm = {
  title: '', slug: '', category: 'Travel', excerpt: '',
  readTime: '4 min read', coverImage: '', content: ''
};

const toSlug = (title) => title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

const BlogManager = () => {
  const [blogs, setBlogs]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [showForm, setShowForm]     = useState(false);
  const [form, setForm]             = useState(emptyForm);
  const [publishing, setPublishing] = useState(false);
  const [seeding, setSeeding]       = useState(false);
  const [toast, setToast]           = useState('');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    const data = await getAllBlogs();
    setBlogs(data);
    setLoading(false);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'title' ? { slug: toSlug(value) } : {})
    }));
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!form.title || !form.slug || !form.content) {
      showToast('❌ Title, Slug and Content are required.');
      return;
    }
    setPublishing(true);
    const res = await addBlog({ ...form, author: 'Dolphin Hub Team' });
    if (res.success) {
      setForm(emptyForm);
      setShowForm(false);
      showToast('✅ Blog post published!');
      fetchBlogs();
    } else {
      showToast('❌ Failed to publish. Try again.');
    }
    setPublishing(false);
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    const res = await deleteBlog(id);
    if (res.success) {
      showToast('🗑️ Post deleted.');
      fetchBlogs();
    }
  };

  const formattedDate = (blog) => blog.createdAt?.seconds
    ? new Date(blog.createdAt.seconds * 1000).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : 'Recently';

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-[9999] bg-white text-slate-900 font-bold px-5 py-3 rounded-xl shadow-2xl border border-slate-200 animate-pulse">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Blog Posts</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowForm(p => !p)}
            className="flex items-center gap-2 bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-xl font-bold hover:bg-green-500/30 transition-colors"
          >
            {showForm ? <><X size={16}/> Cancel</> : <><Plus size={16}/> New Blog Post</>}
          </button>
        </div>
      </div>

      {/* Create Form */}
      {showForm && (
        <div className="bg-white/[0.06] border-[1.5px] border-[#185FA5]/60 rounded-xl p-6 space-y-4">
          <h3 className="text-white font-bold text-base mb-2">Create New Blog Post</h3>
          <form onSubmit={handlePublish} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs text-gray-400 mb-1">Title *</label>
                <input
                  name="title" required value={form.title} onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-[#185FA5] outline-none"
                  placeholder="My Awesome Blog Post"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Slug (auto-generated)</label>
                <input
                  name="slug" required value={form.slug} onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm focus:border-[#185FA5] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Category</label>
                <select
                  name="category" value={form.category} onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white [&>option]:bg-[#0f2347] focus:border-[#185FA5] outline-none"
                >
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-gray-400 mb-1">
                  Excerpt <span className={`ml-2 ${form.excerpt.length > 120 ? 'text-red-400' : 'text-gray-500'}`}>{form.excerpt.length}/120</span>
                </label>
                <textarea
                  name="excerpt" value={form.excerpt} onChange={handleChange} rows={2}
                  maxLength={125}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white resize-none focus:border-[#185FA5] outline-none"
                  placeholder="A short teaser for this post..."
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Read Time</label>
                <input
                  name="readTime" value={form.readTime} onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-[#185FA5] outline-none"
                  placeholder="4 min read"
                />
              </div>
              <div className="md:col-span-2">
                <CloudinaryImageUpload
                  label="Cover Image"
                  value={form.coverImage}
                  onChange={(url) => setForm(prev => ({ ...prev, coverImage: url }))}
                  darkMode={true}
                  height="h-40"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-gray-400 mb-1">Content (HTML or plain text) *</label>
                <textarea
                  name="content" required value={form.content} onChange={handleChange} rows={8}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm resize-y focus:border-[#185FA5] outline-none"
                  placeholder="<p>Start writing your blog content here...</p>"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="submit" disabled={publishing}
                className="flex items-center gap-2 bg-[#185FA5] text-white font-bold px-6 py-2.5 rounded-xl hover:bg-[#0C447C] transition-colors disabled:opacity-50"
              >
                {publishing ? 'Publishing...' : '🚀 Publish Post'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white transition-colors px-4">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Blog List */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center text-gray-400 py-8">Loading posts...</div>
        ) : blogs.length === 0 ? (
          <div className="text-center text-gray-400 py-12 bg-white/5 rounded-xl border border-white/10">
            <p className="font-medium">No blog posts yet.</p>
            <p className="text-sm mt-1">Create your first post above.</p>
          </div>
        ) : (
          blogs.map(blog => (
            <div key={blog.id} className="bg-white/[0.05] border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:bg-white/[0.08] transition-colors">
              {/* Thumbnail */}
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-white/10">
                <img
                  src={blog.coverImage || '/hero-bike.png'}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Info */}
              <div className="flex-grow min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-white text-sm truncate">{blog.title}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex-shrink-0 ${categoryColors[blog.category] || 'bg-gray-500/20 text-gray-300'}`}>
                    {blog.category}
                  </span>
                </div>
                <p className="text-gray-400 text-xs truncate">{blog.excerpt}</p>
                <p className="text-gray-600 text-xs mt-0.5">{formattedDate(blog)} · {blog.readTime}</p>
              </div>
              {/* Delete */}
              <button
                onClick={() => handleDelete(blog.id, blog.title)}
                className="flex-shrink-0 p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/20"
                title="Delete post"
              >
                <Trash2 size={16}/>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BlogManager;
