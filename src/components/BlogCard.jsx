import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const BlogCard = ({ blog }) => {
  const getCategoryStyles = (category) => {
    switch (category) {
      case 'Travel': return 'bg-[#E6F1FB] text-[#185FA5]';
      case 'Bikes': return 'bg-[#FAEEDA] text-[#854F0B]';
      case 'Tips': return 'bg-[#EAF3DE] text-[#3B6D11]';
      case 'News': return 'bg-[#EEEDFE] text-[#3C3489]';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formattedDate = blog.createdAt?.seconds 
    ? new Date(blog.createdAt.seconds * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) 
    : 'Recently';

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-[2px] transition-all flex flex-col h-full group">
      <div className="relative h-[180px] w-full overflow-hidden">
        <img 
          src={blog.coverImage || '/hero-bike.png'} 
          alt={blog.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-sm ${getCategoryStyles(blog.category)}`}>
          {blog.category}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-[16px] font-bold text-slate-900 mb-2 line-clamp-2 leading-tight">
          {blog.title}
        </h3>
        <p className="text-[13px] text-slate-500 mb-4 line-clamp-3 flex-grow">
          {blog.excerpt}
        </p>
        
        <div className="flex items-center justify-between text-[12px] text-slate-400 font-medium mb-4">
          <div className="flex items-center gap-1.5"><Calendar size={14} /> {formattedDate}</div>
          <div className="flex items-center gap-1.5"><Clock size={14} /> {blog.readTime || '3 min read'}</div>
        </div>
        
        <Link 
          to={`/blogs/${blog.slug}`} 
          className="inline-flex items-center gap-1.5 text-[#185FA5] font-bold text-[14px] hover:gap-2 transition-all mt-auto"
        >
          Read More <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
