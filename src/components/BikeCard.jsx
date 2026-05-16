import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Box } from 'lucide-react';

const BikeCard = ({ bike }) => {
  const navigate = useNavigate();
  const [show3D, setShow3D] = useState(false);

  return (
    <div className="bg-white/80 backdrop-blur-[16px] rounded-xl overflow-hidden shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-brand hover:-translate-y-1 hover:scale-[1.02] flex flex-col h-full group">
      {/* Image / 3D Model Section */}
      <div className="relative h-[180px] w-full bg-[#E6F1FB]">
        {/* Type Badge */}
        <div className="absolute top-0 left-0 bg-[#185FA5]/85 text-white text-[11px] px-[10px] py-[3px] rounded-br-[10px] z-20 font-medium tracking-wider">
          {bike.type}
        </div>

        {show3D && bike.sketchfabEmbedId ? (
          <div 
            className="w-full h-full [&>div]:h-full [&>div>iframe]:h-full [&>div>iframe]:w-full"
            dangerouslySetInnerHTML={{ __html: bike.sketchfabEmbedId }} 
          />
        ) : (
          <img 
            src={bike.imageUrl?.[0] || 'https://via.placeholder.com/400x300?text=No+Image'} 
            alt={bike.name}
            className="w-full h-full object-cover animate-fade-in"
          />
        )}
        
        {/* Show 3D Toggle */}
        {!show3D && bike.sketchfabEmbedId && (
          <button 
            onClick={() => setShow3D(true)}
            className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm text-[#185FA5] text-[10px] font-bold px-2 py-1 rounded border border-[#185FA5]/20 flex items-center gap-1 shadow-sm hover:bg-white transition-colors z-20"
          >
            <Box size={12} /> View 3D
          </button>
        )}
      </div>

      {/* Details Section */}
      <div className="p-4 flex flex-col gap-[10px] flex-grow">
        {/* Title and Specs */}
        <div>
          <h3 className="text-[16px] font-[600] text-gray-900 leading-tight">
            {bike.name}
          </h3>
          <p className="text-[12px] text-gray-500 mt-1">
            {bike.specs?.engine || 'N/A'} • {bike.specs?.mileage || 'N/A'}
          </p>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-[#185FA5] font-bold text-[16px]">₹{bike.pricePerDay}/day</span>
          <span className="text-gray-400 text-[12px]">₹{bike.pricePerHour}/hr</span>
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${bike.available ? 'bg-[#22c55e]' : 'bg-[#ef4444]'}`}></div>
            <span className="text-[12px] text-gray-700">
              {bike.available ? 'Available' : 'Booked'}
            </span>
          </div>

          <button 
            onClick={() => navigate(`/book/${bike.id}`)}
            className="bg-[#185FA5] text-white rounded-xl px-[18px] py-[8px] text-[13px] font-bold flex items-center gap-1 hover:bg-[#0C447C] transition-all shadow-sm hover:shadow-brand active:scale-95"
          >
            Claim Ride <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BikeCard;
