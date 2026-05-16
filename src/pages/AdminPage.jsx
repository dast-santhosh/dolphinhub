import { useState, useEffect } from 'react';
import { getBookings, updateBookingStatus, deleteBooking } from '../firebase/bookingService';
import { Lock, RefreshCw, Trash2, CheckCircle } from 'lucide-react';
import FleetManager from '../components/FleetManager';
import BlogManager from '../components/BlogManager';
import TelegramManager from '../components/TelegramManager';

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings');

  const handleLogin = (e) => {
    e.preventDefault();
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';
    if (password === adminPassword) {
      setIsAuthenticated(true);
      fetchBookingsData();
    } else {
      alert('Incorrect password');
    }
  };

  const fetchBookingsData = async () => {
    setLoading(true);
    const bookingsData = await getBookings();
    setBookings(bookingsData);
    setLoading(false);
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    const success = await updateBookingStatus(bookingId, newStatus);
    if (success) {
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    }
  };

  const handleDelete = async (bookingId) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      const success = await deleteBooking(bookingId);
      if (success) {
        setBookings(bookings.filter(b => b.id !== bookingId));
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-[#0a1628] to-[#0f2347] p-4">
        <div className="bg-white/[0.05] backdrop-blur-xl border border-white/10 p-8 rounded-[30px] shadow-2xl max-w-md w-full text-center">
          <div className="w-16 h-16 bg-brand-accent/20 text-brand-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(74,158,255,0.2)]">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Admin Access</h2>
          <p className="text-gray-400 mb-8">Please enter the administrative password.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" 
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/20 text-white focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-colors placeholder-gray-500 text-center"
            />
            <button type="submit" className="w-full bg-brand-accent text-white py-3 rounded-xl font-bold hover:bg-[#3182ce] transition-all shadow-[0_0_15px_rgba(74,158,255,0.3)]">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1628] to-[#0f2347] pt-24 pb-12 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-white/10 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Management Dashboard</h1>
            <div className="flex gap-4 mt-4">
              <button 
                onClick={() => setActiveTab('bookings')}
                className={`pb-2 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'bookings' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                Reservations
              </button>
              <button 
                onClick={() => setActiveTab('fleet')}
                className={`pb-2 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'fleet' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                Fleet Inventory
              </button>
              <button 
                onClick={() => setActiveTab('blogs')}
                className={`pb-2 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'blogs' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                Blogs
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`pb-2 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'notifications' ? 'border-brand-accent text-brand-accent' : 'border-transparent text-gray-400 hover:text-white'}`}
              >
                Notifications
              </button>
            </div>
          </div>
          {activeTab === 'bookings' && (
            <button 
              onClick={fetchBookingsData}
              className="flex items-center gap-2 bg-brand-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-[#3182ce] transition-colors shadow-[0_0_10px_rgba(74,158,255,0.3)]"
            >
              <RefreshCw size={18} /> Refresh
            </button>
          )}
        </div>

        {activeTab === 'bookings' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
            <div className="col-span-full p-8 text-center text-gray-400">Loading bookings...</div>
          ) : bookings.length === 0 ? (
            <div className="col-span-full p-8 text-center text-gray-400">No bookings found.</div>
          ) : (
            bookings.map((booking) => (
              <div key={booking.id} className="bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:shadow-[0_0_20px_rgba(74,158,255,0.1)] transition-all">
                {/* Image & Status Header */}
                <div className="relative h-40 bg-white/5 flex items-center justify-center p-4">
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md z-20 ${
                    booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                    booking.status === 'cancelled' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                    booking.status === 'completed' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                    'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                  }`}>
                    {booking.status.toUpperCase()}
                  </span>
                  
                  <img 
                    src={booking.bikeImage || '/hero-bike.png'} 
                    alt={booking.bikeName} 
                    className="h-full object-contain drop-shadow-xl z-10" 
                  />
                  {/* Decorative background blur behind image */}
                  <div className="absolute inset-0 bg-brand-accent/5 blur-xl rounded-full scale-150"></div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-white text-lg">{booking.bikeName}</h3>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">ID: {booking.bookingId}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-brand-accent text-lg">₹{booking.totalPrice}</div>
                      <div className="text-xs text-gray-400">{booking.totalDays} Days</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Customer:</span>
                      <span className="text-white font-medium">{booking.userName}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Phone:</span>
                      <span className="text-white font-medium">{booking.phone}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Dates:</span>
                      <span className="text-white font-medium text-xs">{booking.startDate} to {booking.endDate}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                    {booking.status === 'pending' && (
                      <button 
                        onClick={() => handleStatusChange(booking.id, 'confirmed')}
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-500/10 text-green-400 hover:bg-green-500/20 rounded-xl transition-colors border border-green-500/20 text-sm font-bold"
                      >
                        <CheckCircle size={16} /> Confirm
                      </button>
                    )}
                    {(booking.status === 'confirmed' || booking.status === 'pending') && (
                      <button 
                        onClick={() => handleStatusChange(booking.id, 'completed')}
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-brand-accent/10 text-brand-accent hover:bg-brand-accent/20 rounded-xl transition-colors border border-brand-accent/20 text-sm font-bold"
                      >
                        <CheckCircle size={16} /> Complete
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(booking.id)}
                      className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors border border-red-500/20"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        ) : activeTab === 'fleet' ? (
          <FleetManager />
        ) : activeTab === 'blogs' ? (
          <BlogManager />
        ) : (
          <TelegramManager />
        )}
      </div>
    </div>
  );
};

export default AdminPage;
