import { useState, useEffect } from 'react';
import {
  getTelegramChats, addTelegramChat, toggleTelegramChat,
  updateTelegramChat, deleteTelegramChat, sendTelegramNotification
} from '../firebase/telegramService';
import {
  Plus, Trash2, Edit2, Save, X, Send, Bell, BellOff,
  ToggleLeft, ToggleRight, Info
} from 'lucide-react';

const TelegramManager = () => {
  const [chats, setChats]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showAdd, setShowAdd]     = useState(false);
  const [editId, setEditId]       = useState(null);
  const [form, setForm]           = useState({ chatId: '', label: '' });
  const [editForm, setEditForm]   = useState({ chatId: '', label: '' });
  const [saving, setSaving]       = useState(false);
  const [testing, setTesting]     = useState(false);
  const [toast, setToast]         = useState('');

  useEffect(() => { fetchChats(); }, []);

  const fetchChats = async () => {
    setLoading(true);
    const data = await getTelegramChats();
    setChats(data);
    setLoading(false);
  };

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.chatId) { showToast('❌ Chat ID is required.'); return; }
    setSaving(true);
    const res = await addTelegramChat(form);
    if (res.success) {
      setForm({ chatId: '', label: '' });
      setShowAdd(false);
      showToast('✅ Chat ID added!');
      fetchChats();
    } else {
      showToast(`❌ ${res.error}`);
    }
    setSaving(false);
  };

  const handleToggle = async (id, current) => {
    await toggleTelegramChat(id, !current);
    fetchChats();
  };

  const handleEditSave = async (id) => {
    setSaving(true);
    const res = await updateTelegramChat(id, editForm);
    if (res.success) {
      setEditId(null);
      showToast('✅ Updated!');
      fetchChats();
    } else {
      showToast(`❌ ${res.error}`);
    }
    setSaving(false);
  };

  const handleDelete = async (id, label) => {
    if (!window.confirm(`Remove "${label || id}"?`)) return;
    const res = await deleteTelegramChat(id);
    if (res.success) { showToast('🗑️ Removed.'); fetchChats(); }
  };

  const handleTest = async () => {
    setTesting(true);
    await sendTelegramNotification(
      `<b>🔔 Dolphin Hub Test</b>\n\nThis is a test notification from the admin panel.\n\n✅ If you received this, notifications are working correctly.`
    );
    showToast('📨 Test message sent to all active chats!');
    setTesting(false);
  };

  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-[9999] bg-white text-slate-900 font-bold px-5 py-3 rounded-xl shadow-2xl border border-slate-200">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h2 className="text-xl font-bold text-white">Telegram Notifications</h2>
        <div className="flex gap-2">
          <button
            onClick={handleTest}
            disabled={testing || chats.filter(c => c.enabled).length === 0}
            className="flex items-center gap-2 bg-blue-500/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-xl font-bold hover:bg-blue-500/30 transition-colors disabled:opacity-40 text-sm"
          >
            <Send size={14}/> {testing ? 'Sending…' : 'Test'}
          </button>
          <button
            onClick={() => setShowAdd(p => !p)}
            className="flex items-center gap-2 bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-xl font-bold hover:bg-green-500/30 transition-colors text-sm"
          >
            {showAdd ? <><X size={14}/> Cancel</> : <><Plus size={14}/> Add Chat ID</>}
          </button>
        </div>
      </div>

      {/* Bot token status */}
      <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${token ? 'bg-green-500/10 border-green-500/30 text-green-300' : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300'}`}>
        <Info size={16} className="mt-0.5 shrink-0"/>
        {token
          ? 'Bot token is configured. Notifications are active.'
          : <>Bot token not set. Add <code className="bg-black/30 px-1.5 py-0.5 rounded text-xs font-mono">VITE_TELEGRAM_BOT_TOKEN=your_token</code> to <code className="bg-black/30 px-1.5 py-0.5 rounded text-xs font-mono">.env.local</code> to enable sending.</>
        }
      </div>

      {/* How to get Chat ID */}
      <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 text-xs text-gray-400 space-y-1">
        <p className="font-bold text-gray-300 text-sm mb-2">How to get your Telegram Chat ID</p>
        <p>1. Open Telegram and start a chat with <span className="text-blue-400 font-mono">@userinfobot</span></p>
        <p>2. Send it any message — it will reply with your numeric Chat ID.</p>
        <p>3. For group notifications: add your bot to the group, then use <span className="text-blue-400 font-mono">@getidsbot</span> to get the group's Chat ID (usually negative, e.g. <span className="text-blue-400 font-mono">-100xxxxxxxxx</span>).</p>
        <p>4. Paste the Chat ID below and label it (e.g. "Owner", "Manager").</p>
      </div>

      {/* Add form */}
      {showAdd && (
        <form onSubmit={handleAdd} className="bg-white/[0.06] border border-[#185FA5]/60 rounded-xl p-5 space-y-4">
          <h3 className="text-white font-bold">Add Telegram Chat ID</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Chat ID *</label>
              <input
                required value={form.chatId}
                onChange={e => setForm(p => ({ ...p, chatId: e.target.value }))}
                placeholder="e.g. 123456789 or -100987654321"
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm focus:border-[#185FA5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Label (who is this?)</label>
              <input
                value={form.label}
                onChange={e => setForm(p => ({ ...p, label: e.target.value }))}
                placeholder="e.g. Owner, Manager, Group"
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-[#185FA5] outline-none"
              />
            </div>
          </div>
          <button
            type="submit" disabled={saving}
            className="bg-[#185FA5] text-white font-bold px-6 py-2.5 rounded-xl hover:bg-[#0C447C] transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <Plus size={15}/> {saving ? 'Adding…' : 'Add Chat ID'}
          </button>
        </form>
      )}

      {/* Chat list */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center text-gray-400 py-8">Loading…</div>
        ) : chats.length === 0 ? (
          <div className="text-center text-gray-400 py-12 bg-white/5 rounded-xl border border-white/10">
            <Bell size={28} className="mx-auto mb-3 opacity-40"/>
            <p className="font-medium">No chat IDs yet.</p>
            <p className="text-sm mt-1">Add a Telegram Chat ID to receive booking notifications.</p>
          </div>
        ) : (
          chats.map(chat => (
            <div key={chat.id} className={`bg-white/[0.05] border rounded-xl p-4 transition-colors ${chat.enabled ? 'border-white/10 hover:bg-white/[0.08]' : 'border-white/5 opacity-60'}`}>
              {editId === chat.id ? (
                /* ── Edit mode ── */
                <div className="flex flex-col md:flex-row gap-3 items-start md:items-end">
                  <div className="flex-1">
                    <label className="block text-xs text-gray-400 mb-1">Chat ID</label>
                    <input
                      value={editForm.chatId}
                      onChange={e => setEditForm(p => ({ ...p, chatId: e.target.value }))}
                      className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-white font-mono text-sm outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs text-gray-400 mb-1">Label</label>
                    <input
                      value={editForm.label}
                      onChange={e => setEditForm(p => ({ ...p, label: e.target.value }))}
                      className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-white outline-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEditSave(chat.id)} disabled={saving} className="p-2.5 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg hover:bg-green-500/30 transition-colors">
                      <Save size={15}/>
                    </button>
                    <button onClick={() => setEditId(null)} className="p-2.5 bg-white/10 text-gray-400 border border-white/10 rounded-lg hover:bg-white/20 transition-colors">
                      <X size={15}/>
                    </button>
                  </div>
                </div>
              ) : (
                /* ── View mode ── */
                <div className="flex items-center gap-4">
                  {/* Enable toggle */}
                  <button
                    onClick={() => handleToggle(chat.id, chat.enabled)}
                    className={`shrink-0 transition-colors ${chat.enabled ? 'text-green-400 hover:text-green-300' : 'text-gray-600 hover:text-gray-400'}`}
                    title={chat.enabled ? 'Active — click to disable' : 'Disabled — click to enable'}
                  >
                    {chat.enabled ? <ToggleRight size={28}/> : <ToggleLeft size={28}/>}
                  </button>
                  {/* Info */}
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-white text-sm">{chat.label || 'Unnamed'}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${chat.enabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-500'}`}>
                        {chat.enabled ? 'ACTIVE' : 'PAUSED'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs font-mono mt-0.5">{chat.chatId}</p>
                  </div>
                  {/* Actions */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => { setEditId(chat.id); setEditForm({ chatId: chat.chatId, label: chat.label }); }}
                      className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors border border-blue-500/20"
                      title="Edit"
                    >
                      <Edit2 size={14}/>
                    </button>
                    <button
                      onClick={() => handleDelete(chat.id, chat.label)}
                      className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/20"
                      title="Delete"
                    >
                      <Trash2 size={14}/>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {chats.length > 0 && (
        <p className="text-gray-500 text-xs text-center">
          {chats.filter(c => c.enabled).length} of {chats.length} chat ID{chats.length !== 1 ? 's' : ''} active
        </p>
      )}
    </div>
  );
};

export default TelegramManager;
