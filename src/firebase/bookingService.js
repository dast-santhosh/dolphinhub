import { collection, doc, setDoc, getDoc, updateDoc, deleteDoc, getDocs, serverTimestamp, query, orderBy, onSnapshot, arrayUnion } from 'firebase/firestore';
import { db } from './firebase';
import { getClientIp } from '../utils/ipHelper';
import { sendTelegramNotification as broadcastTelegram } from './telegramService';

export const sendTelegramNotification = async (booking) => {
  const message =
    `<b>New Booking — Dolphin Hub</b>\n\n` +
    `ID: <code>${booking.bookingId}</code>\n` +
    `Bike: ${booking.bikeName}\n` +
    `Name: ${booking.userName}\n` +
    `Phone: ${booking.phone}\n` +
    `Licence: ${booking.licenseNo}\n` +
    `From: ${booking.startDate}  To: ${booking.endDate}\n` +
    `Duration: ${booking.totalDays} day(s)\n` +
    `Total: Rs.${booking.totalPrice}\n\n` +
    `Status: CONFIRMED`;

  // Send to all Firestore-managed chat IDs (dynamic system)
  await broadcastTelegram(message);

  // Also send to the .env fallback chat ID if present (legacy support)
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
  if (token && chatId) {
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'HTML' })
      });
    } catch (e) { console.error('Telegram fallback failed:', e); }
  }
};

export const createBooking = async (bookingData) => {
  try {
    const ip = await getClientIp();

    // 1. Check for VPN/Proxy using a free public API
    try {
      const vpnCheckRes = await fetch(`https://ipwho.is/${ip}`);
      const vpnData = await vpnCheckRes.json();
      if (vpnData.success && vpnData.security) {
        if (vpnData.security.vpn || vpnData.security.proxy || vpnData.security.tor) {
          return { success: false, error: "VPN/Proxy detected. Please disable to book." };
        }
      }
    } catch (e) {
      console.warn("VPN check failed, proceeding anyway", e);
    }

    // 2. IP Limits Check (max 3 active bookings per IP, for example)
    const ipLimitRef = doc(db, 'ipLimits', ip);
    const ipLimitSnap = await getDoc(ipLimitRef);
    if (ipLimitSnap.exists()) {
      const limits = ipLimitSnap.data();
      if (limits.bookingIds && limits.bookingIds.length >= 3) {
        return { success: false, error: "Booking limit reached for your IP address." };
      }
    }

    // 3. Generate bookingId
    const bookingId = 'DH' + Date.now().toString(36).toUpperCase();

    // 4. Write to bookings
    const bookingRef = doc(db, 'bookings', bookingId);
    await setDoc(bookingRef, {
      ...bookingData,
      bookingId,
      status: 'confirmed',
      ipAddress: ip,
      createdAt: serverTimestamp()
    });

    // 5. Update ipLimits array
    await setDoc(ipLimitRef, {
      ip,
      bookingIds: arrayUnion(bookingId)
    }, { merge: true });

    // 6. Send notification
    await sendTelegramNotification({ ...bookingData, bookingId, ipAddress: ip });

    return { success: true, id: bookingId };
  } catch (error) {
    console.error("Error creating booking:", error);
    return { success: false, error: error.message };
  }
};

export const getAllBookings = (callback) => {
  const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const bookings = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(bookings);
  });
};

export const cancelBooking = async (id) => {
  try {
    await updateDoc(doc(db, 'bookings', id), {
      status: 'cancelled'
    });
    return true;
  } catch (error) {
    console.error("Error cancelling booking:", error);
    return false;
  }
};

export const completeBooking = async (id) => {
  try {
    await updateDoc(doc(db, 'bookings', id), {
      status: 'completed'
    });
    return true;
  } catch (error) {
    console.error("Error completing booking:", error);
    return false;
  }
};

export const getBookings = async () => {
  try {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return [];
  }
};

export const updateBookingStatus = async (bookingId, newStatus) => {
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: newStatus
    });
    return true;
  } catch (error) {
    console.error("Error updating status:", error);
    return false;
  }
};

export const deleteBooking = async (bookingId) => {
  try {
    await deleteDoc(doc(db, 'bookings', bookingId));
    return true;
  } catch (error) {
    console.error("Error deleting booking:", error);
    return false;
  }
};
