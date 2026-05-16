import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import TicketCard from '../components/TicketCard';

const BookingConfirmedPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking } = location.state || {};
  const ticketRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!booking) {
      navigate('/book');
      return;
    }
    setMounted(true);
  }, [booking, navigate]);

  if (!booking) return null;

  const handleDownloadJPG = () => {
    if (ticketRef.current) {
      html2canvas(ticketRef.current, { scale: 2, useCORS: true, backgroundColor: '#ffffff' })
        .then(canvas => {
          canvas.toBlob(blob => {
            if (blob) saveAs(blob, `DolphinHub-Ticket-${booking.bookingId}.jpg`);
          }, 'image/jpeg', 0.95);
        });
    }
  };

  const handleDownloadPDF = () => {
    if (ticketRef.current) {
      html2canvas(ticketRef.current, { scale: 2, useCORS: true, backgroundColor: '#ffffff' })
        .then(canvas => {
          const img = canvas.toDataURL('image/jpeg', 0.95);
          const pdf = new jsPDF({ orientation: 'portrait', unit: 'px', format: [canvas.width/2, canvas.height/2] });
          pdf.addImage(img, 'JPEG', 0, 0, canvas.width/2, canvas.height/2);
          pdf.save(`DolphinHub-Ticket-${booking.bookingId}.pdf`);
        });
    }
  };

  const handleWhatsAppShare = () => {
    const text = `My Dolphin Hub bike booking is confirmed! \n\nBooking ID: ${booking.bookingId}\nBike: ${booking.bikeName}\nDates: ${booking.startDate} to ${booking.endDate}\nTotal: ₹${booking.totalPrice}\n\nBook yours at dolphinhub.in/book`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-[#F0F4F8] min-h-screen font-sans pb-12">
      {/* CONFIRMATION HEADER */}
      <div className="bg-white w-full py-10 px-4 text-center shadow-sm rounded-b-[32px] mb-8 relative overflow-hidden">
        <div className={`flex justify-center mb-4 transition-transform duration-500 ease-out ${mounted ? 'scale-100' : 'scale-0'}`}>
          <div className="bg-green-100 p-3 rounded-full">
            <CheckCircle size={48} className="text-green-500" />
          </div>
        </div>
        <h1 className="text-[20px] font-bold text-[#185FA5] mb-1">Booking Confirmed!</h1>
        <p className="text-[13px] text-gray-500">Your ride is ready. See you soon!</p>
      </div>

      <div className="px-4">
        {/* TICKET CARD */}
        <div className="flex justify-center mb-8">
          <TicketCard booking={booking} ref={ticketRef} />
        </div>

        {/* DOWNLOAD BUTTONS */}
        <div className="max-w-[380px] mx-auto space-y-3 mb-8">
          <button 
            onClick={handleDownloadJPG}
            className="w-full bg-[#185FA5] text-white rounded-full py-[14px] text-[14px] font-medium active:scale-95 transition-transform"
          >
            ⬇ Download JPG
          </button>
          
          <button 
            onClick={handleDownloadPDF}
            className="w-full bg-white border-[1.5px] border-[#185FA5] text-[#185FA5] rounded-full py-[14px] text-[14px] font-medium active:scale-95 transition-transform"
          >
            ⬇ Download PDF
          </button>

          <button 
            onClick={handleWhatsAppShare}
            className="w-full bg-[#25D366] text-white rounded-full py-[14px] text-[14px] font-medium active:scale-95 transition-transform"
          >
            📲 Share on WhatsApp
          </button>
        </div>

        {/* BOTTOM LINKS */}
        <div className="text-center space-y-4 max-w-[380px] mx-auto">
          <button 
            onClick={() => navigate('/book')}
            className="block w-full text-[14px] font-bold text-[#185FA5] hover:underline"
          >
            Book Another Bike
          </button>
          <button 
            onClick={() => navigate('/')}
            className="block w-full text-[13px] font-medium text-slate-500 hover:text-slate-900"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmedPage;
