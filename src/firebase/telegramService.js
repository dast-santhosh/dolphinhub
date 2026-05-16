import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  getDocs, serverTimestamp, query, where
} from 'firebase/firestore';
import { db } from './firebase';

const COL = 'telegramChats';

/** Fetch all saved chat IDs */
export const getTelegramChats = async () => {
  const snap = await getDocs(collection(db, COL));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

/** Add a new chat ID */
export const addTelegramChat = async ({ chatId, label }) => {
  try {
    const ref = await addDoc(collection(db, COL), {
      chatId: String(chatId).trim(),
      label: label || 'Owner',
      enabled: true,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: ref.id };
  } catch (e) {
    return { success: false, error: e.message };
  }
};

/** Toggle enabled/disabled */
export const toggleTelegramChat = async (id, enabled) => {
  try {
    await updateDoc(doc(db, COL, id), { enabled });
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
};

/** Update label */
export const updateTelegramChat = async (id, { chatId, label }) => {
  try {
    await updateDoc(doc(db, COL, id), { chatId: String(chatId).trim(), label });
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
};

/** Delete a chat ID */
export const deleteTelegramChat = async (id) => {
  try {
    await deleteDoc(doc(db, COL, id));
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
};

/**
 * Send a Telegram notification to all enabled chat IDs.
 * Requires VITE_TELEGRAM_BOT_TOKEN in .env.local
 */
export const sendTelegramNotification = async (message) => {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.warn('Telegram bot token not set. Skipping notification.');
    return;
  }

  try {
    const chats = await getTelegramChats();
    const enabled = chats.filter(c => c.enabled);

    await Promise.all(
      enabled.map(({ chatId }) =>
        fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'HTML',
          }),
        })
      )
    );
  } catch (e) {
    console.error('Telegram notification failed:', e);
  }
};
