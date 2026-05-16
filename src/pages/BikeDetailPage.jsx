import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Zap, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { getBikeById } from '../firebase/bikeService';
import BookingForm from '../components/BookingForm';

const BikeDetailPage = () => {
  const { bikeId } = useParams();
  const navigate = useNavigate();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [show3D, setShow3D] = useState(false);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    const fetchBike = async () => {
      const data = await getBikeById(bikeId);
      if (data) {
        setBike(data);
      } else {
        navigate('/book');
      }
      setLoading(false);
    };
    fetchBike();
  }, [bikeId, navigate]);

  useEffect(() => {
    let timer;
    if (bike?.sketchfabEmbedId) {
      timer = setTimeout(() => {
        setShow3D(true);
      }, 12000); // Wait 12 seconds while it loads in background
    }
    return () => clearTimeout(timer);
  }, [bike]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F0F4F8] flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#185FA5]"></div>
      </div>
    );
  }

  if (!bike) return null;

  const images = bike.imageUrl || [];
  const nextImage = () => setCurrentImageIdx((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIdx((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="bg-[#F0F4F8] min-h-screen font-sans">
      <div className="max-w-[480px] mx-auto bg-[#F0F4F8] min-h-screen shadow-2xl relative pb-8 pt-24 flex flex-col">

        <div className="flex flex-col gap-4">
          {/* Visual Section */}
          <div className="relative h-[250px] w-full bg-[#E6F1FB] overflow-hidden">
            {/* Hidden 3D iframe loading in background */}
            {bike.sketchfabEmbedId && (
              <div 
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${show3D ? 'opacity-100 z-10' : 'opacity-0 -z-10 pointer-events-none'} [&>div]:h-full [&>div>iframe]:h-full [&>div>iframe]:w-full`}
                dangerouslySetInnerHTML={{ __html: bike.sketchfabEmbedId }}
              />
            )}

            {/* Images Carousel */}
            <div className={`absolute inset-0 w-full h-full bg-[#E6F1FB] overflow-hidden transition-opacity duration-1000 ${show3D ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              {/* Blurred Background */}
              <div 
                className="absolute inset-0 w-full h-full bg-center bg-cover blur-xl opacity-30 scale-110 transition-all duration-500"
                style={{ backgroundImage: `url(${images[currentImageIdx]})` }}
              />
              
              {/* Foreground Uncropped Image */}
              <img 
                src={images[currentImageIdx]} 
                alt={bike.name} 
                className="relative z-10 w-full h-full object-contain drop-shadow-xl animate-fade-in" 
              />
              {images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 backdrop-blur-sm p-1 rounded-full text-gray-800 hover:bg-white transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 backdrop-blur-sm p-1 rounded-full text-gray-800 hover:bg-white transition-colors">
                    <ChevronRight size={20} />
                  </button>
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                    {images.map((_, i) => (
                      <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentImageIdx ? 'bg-[#185FA5]' : 'bg-gray-300'}`}></div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="px-4 space-y-6">
            {/* Header Info */}
            <div>
              <div className="flex justify-between items-start mb-1">
                <span className="inline-block px-2.5 py-1 bg-[#185FA5]/10 text-[#185FA5] text-[10px] rounded-md font-bold uppercase tracking-wider border border-[#185FA5]/20">
                  {bike.type}
                </span>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${bike.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className="text-[12px] font-bold text-gray-700">{bike.available ? 'Available' : 'Booked'}</span>
                </div>
              </div>
              <h1 className="text-[24px] font-extrabold tracking-tight text-gray-900 mb-2">
                {bike.name}
              </h1>
              <div className="flex items-baseline gap-2">
                <span className="text-[22px] font-extrabold text-[#185FA5]">₹{bike.pricePerDay}<span className="text-[14px] text-gray-500">/day</span></span>
                <span className="text-[13px] text-gray-400 font-medium">₹{bike.pricePerHour}/hr</span>
              </div>
            </div>

            {/* Description & Specs */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
              <h3 className="text-[16px] font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Info size={18} className="text-[#185FA5]"/> Description
              </h3>
              <p className="text-[13px] text-slate-600 leading-relaxed mb-6">{bike.description}</p>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#F0F4F8] p-3 rounded-lg text-center flex flex-col items-center hover:shadow-sm transition-shadow">
                  <Zap size={20} className="text-[#185FA5] mb-1.5" />
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-0.5">Engine</div>
                  <div className="text-[12px] font-bold text-slate-900">{bike.specs?.engine}</div>
                </div>
                <div className="bg-[#F0F4F8] p-3 rounded-lg text-center flex flex-col items-center hover:shadow-sm transition-shadow">
                  <MapPin size={20} className="text-[#185FA5] mb-1.5" />
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-0.5">Mileage</div>
                  <div className="text-[12px] font-bold text-slate-900">{bike.specs?.mileage}</div>
                </div>
                <div className="bg-[#F0F4F8] p-3 rounded-lg text-center flex flex-col items-center hover:shadow-sm transition-shadow">
                  <div className="w-5 h-5 rounded-full border-2 border-white shadow-sm mb-1.5" style={{ backgroundColor: bike.specs?.color.toLowerCase() === 'black' ? '#222' : bike.specs?.color.toLowerCase() === 'granite black' ? '#333' : 'gray' }}></div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-0.5">Color</div>
                  <div className="text-[12px] font-bold text-slate-900 line-clamp-1">{bike.specs?.color}</div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="mb-4">
              <BookingForm bike={bike} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeDetailPage;
