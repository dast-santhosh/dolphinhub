import { forwardRef } from 'react';

const TicketCard = forwardRef(({ booking }, ref) => {
  if (!booking) return null;

  return (
    <div ref={ref} className="bg-white rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.12)] max-w-[380px] w-full mx-auto overflow-hidden">
      
      {/* HEADER BAND */}
      <div className="bg-[#185FA5] p-[20px] flex justify-between items-center">
        <div className="text-white text-[18px] font-bold">🐬 Dolphin Hub</div>
        <div className="text-white text-[11px] tracking-[2px] font-bold">RENTAL TICKET</div>
      </div>

      {/* BIKE IMAGE STRIP */}
      {/* We use the bikeImage from booking if available, else a placeholder */}
      <div className="w-full h-[160px] bg-[#E6F1FB] flex justify-center items-center overflow-hidden">
        <img 
          src={booking.bikeImage || '/hero-bike.png'} 
          alt={booking.bikeName} 
          className="w-full h-full object-contain mix-blend-multiply" 
        />
      </div>

      {/* BOOKING ID BAND */}
      <div className="bg-[#F0F4F8] py-[12px] px-[20px] flex justify-between items-center">
        <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Booking ID</div>
        <div className="text-[14px] font-mono font-bold text-[#185FA5]">{booking.bookingId}</div>
      </div>

      <div className="border-t-[2px] border-dashed border-[#E2E8F0]"></div>

      {/* INFO GRID */}
      <div className="p-[20px] grid grid-cols-2 gap-[16px]">
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">Rider Name</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium">{booking.userName}</div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">License No.</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium uppercase">{booking.licenseNo}</div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">Phone No.</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium">{booking.phone}</div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">Booked On</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium">
            {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">From Date</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium">{booking.startDate}</div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">To Date</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium">{booking.endDate}</div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">Duration</div>
          <div className="text-[14px] text-[#1a1a1a] font-medium">{booking.totalDays} Day(s)</div>
        </div>
        <div>
          <div className="text-[11px] text-[#888] mb-[2px] font-bold uppercase tracking-wider">Total Amount</div>
          <div className="text-[14px] text-[#185FA5] font-bold">₹{booking.totalPrice}</div>
        </div>
      </div>

      <div className="border-t-[2px] border-dashed border-[#E2E8F0]"></div>

      {/* STATUS FOOTER */}
      <div className="bg-[#E6F1FB] py-[12px] px-[20px] flex justify-between items-center">
        <div className="flex items-center gap-[6px]">
          <div className="w-[8px] h-[8px] bg-[#22c55e] rounded-full animate-pulse"></div>
          <div className="text-[13px] font-bold text-[#185FA5]">CONFIRMED</div>
        </div>
        <div className="text-[12px] text-slate-500 font-medium">Pay at pickup</div>
      </div>

      {/* BOTTOM STRIP */}
      <div className="bg-[#185FA5] py-[8px] px-[20px] text-center">
        <div className="text-[11px] text-white/70 font-medium">No online payment needed — Dolphin Hub</div>
      </div>

    </div>
  );
});

export default TicketCard;
