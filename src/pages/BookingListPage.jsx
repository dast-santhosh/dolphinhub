import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bike } from 'lucide-react';
import { subscribeToBikes } from '../firebase/bikeService';
import BikeCard from '../components/BikeCard';

const BookingListPage = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('All');

  useEffect(() => {
    const unsubscribe = subscribeToBikes((bikesData) => {
      setBikes(bikesData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const categories = ["All", "Scooter", "Commuter", "Classic", "Sports", "Adventure"];
  
  const filteredBikes = selectedType === 'All' 
    ? bikes 
    : bikes.filter(bike => bike.type === selectedType);

  return (
    <div className="bg-[#F0F4F8] min-h-screen font-sans w-full">
      <div className="bg-[#F0F4F8] min-h-screen relative pb-8 pt-24 flex flex-col w-full">

        {/* HERO BANNER */}
        <div className="bg-gradient-to-r from-[#185FA5] to-[#0C447C] rounded-xl mx-4 mt-4 p-5 text-white flex justify-between items-center shadow-brand">
          <div>
            <h2 className="text-[22px] md:text-[28px] font-bold leading-tight">Claim Your Ride</h2>
            <p className="text-[13px] md:text-[15px] text-white/70 mt-1">Hit the streets in seconds</p>
          </div>
          <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm shadow-inner">
            <Bike size={32} className="text-white/90 md:w-10 md:h-10" />
          </div>
        </div>

        {/* FILTER PILLS ROW */}
        <div className="mt-6 mb-4">
          <div className="flex gap-2 overflow-x-auto px-4 hide-scrollbar pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedType(cat)}
                className={`whitespace-nowrap rounded-xl text-[13px] px-[18px] py-[8px] font-bold transition-all duration-300 active:scale-95 ${
                  selectedType === cat 
                    ? 'bg-[#185FA5] text-white shadow-brand' 
                    : 'bg-white/80 backdrop-blur-sm text-[#185FA5] border border-[#185FA5]/30 hover:bg-[#E6F1FB] hover:shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* BIKE CARDS GRID */}
        <div className="px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 flex-grow">
          {loading ? (
            // Skeleton Loading
            <>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-xl h-[320px] overflow-hidden shadow-sm animate-pulse border border-slate-100">
                  <div className="h-[180px] bg-slate-200"></div>
                  <div className="p-4 space-y-4">
                    <div className="h-5 bg-slate-200 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/3"></div>
                    <div className="flex justify-between items-end mt-4">
                      <div className="h-6 bg-slate-200 rounded w-1/4"></div>
                      <div className="h-8 bg-slate-200 rounded-xl w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : filteredBikes.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-400">
              <Bike size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-[15px]">No bikes available in this category.</p>
            </div>
          ) : (
            filteredBikes.map(bike => (
              <BikeCard key={bike.id} bike={bike} />
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="mt-8 pt-6 pb-2 text-center text-[12px] text-gray-400 font-medium border-t border-gray-200 mx-4">
          © {new Date().getFullYear()} Dolphin Hub - Inkplay Digital
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}} />
    </div>
  );
};

export default BookingListPage;
