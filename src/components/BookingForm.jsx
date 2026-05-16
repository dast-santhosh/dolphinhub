import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, FileText, Calendar } from 'lucide-react';
import { createBooking } from '../firebase/bookingService';
import { generateTicketId } from '../utils/ticketGenerator';
import { getClientIp } from '../utils/ipHelper';

const BookingForm = ({ bike }) => {
  const [formData, setFormData] = useState({
    userName: '', phone: '', licenseNo: '', startDate: '', endDate: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const calculateTotal = () => {
    if (!formData.startDate || !formData.endDate) return { days: 0, price: 0 };
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return { days: diffDays, price: diffDays * bike.pricePerDay };
  };

  const { days, price } = calculateTotal();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const ipAddress = await getClientIp();
    const bookingId = generateTicketId();

    const bookingData = {
      bikeId: bike.id,
      bikeName: bike.name,
      bikeImage: bike.imageUrl?.[0] || '/hero-bike.png',
      ...formData,
      totalDays: days,
      totalPrice: price,
      status: 'pending',
      ipAddress,
      bookingId
    };

    const result = await createBooking(bookingData);
    setLoading(false);

    if (result.success) {
      navigate('/booking-confirmed', { 
        state: { booking: bookingData } 
      });
    } else {
      alert("Failed to book. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-slate-900 mb-6">Claim Your Ride</h3>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-gray-700 flex items-center gap-2">
              <User size={16} className="text-[#185FA5]"/> Full Name
            </label>
            <input required type="text" name="userName" value={formData.userName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-[#185FA5] focus:border-[#185FA5] transition-colors placeholder-gray-400" placeholder="John Doe" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-gray-700 flex items-center gap-2">
              <Phone size={16} className="text-[#185FA5]"/> Phone Number
            </label>
            <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-[#185FA5] focus:border-[#185FA5] transition-colors placeholder-gray-400" placeholder="+91 9876543210" />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[13px] font-bold text-gray-700 flex items-center gap-2">
            <FileText size={16} className="text-[#185FA5]"/> Driving License Number
          </label>
          <input required type="text" name="licenseNo" value={formData.licenseNo} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-[#185FA5] focus:border-[#185FA5] transition-colors placeholder-gray-400" placeholder="DL-14-20110012345" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-gray-700 flex items-center gap-2">
              <Calendar size={16} className="text-[#185FA5]"/> Start Date
            </label>
            <input required type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-[#185FA5] focus:border-[#185FA5] transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-gray-700 flex items-center gap-2">
              <Calendar size={16} className="text-[#185FA5]"/> End Date
            </label>
            <input required type="date" name="endDate" value={formData.endDate} onChange={handleChange} min={formData.startDate} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-[#185FA5] focus:border-[#185FA5] transition-colors" />
          </div>
        </div>
        
        {formData.startDate && formData.endDate && (
          <div className="bg-[#F0F4F8] p-5 rounded-xl border border-gray-100 mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-500 text-sm font-medium">Duration</span>
              <span className="font-bold text-gray-900">{days} Days</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-500 text-sm font-medium">Rate</span>
              <span className="font-bold text-gray-900">₹{bike.pricePerDay} / day</span>
            </div>
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
              <span className="text-[16px] font-bold text-gray-900">Total Amount</span>
              <span className="text-[20px] font-extrabold text-[#185FA5]">₹{price}</span>
            </div>
          </div>
        )}

        <button type="submit" disabled={loading} className="w-full mt-6 bg-[#185FA5] text-white py-4 rounded-xl font-bold text-[16px] hover:bg-[#0C447C] transition-all shadow-sm hover:shadow-brand active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
          {loading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Confirm & Ride'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
