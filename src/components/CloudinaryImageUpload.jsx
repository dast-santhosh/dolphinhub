import { useState, useRef } from 'react';
import { uploadToCloudinary } from '../utils/cloudinaryService';
import { Upload, X, CheckCircle2, Loader2, ImageIcon } from 'lucide-react';

/**
 * CloudinaryImageUpload
 * Props:
 *   value      — current image URL (string)
 *   onChange   — called with new URL after upload
 *   label      — field label (optional)
 *   darkMode   — true for dark admin panel style, false for light forms
 *   height     — preview height class (default 'h-40')
 */
const CloudinaryImageUpload = ({ value, onChange, label = 'Image', darkMode = false, height = 'h-40' }) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File must be under 10 MB.');
      return;
    }

    setError('');
    setUploading(true);
    setProgress(0);

    try {
      const url = await uploadToCloudinary(file, setProgress);
      onChange(url);
    } catch (err) {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleInputChange = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleClear = () => {
    onChange('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const base = darkMode
    ? 'border-2 border-dashed rounded-xl cursor-pointer transition-all '
    : 'border-2 border-dashed rounded-xl cursor-pointer transition-all ';

  const idle = darkMode
    ? 'border-white/20 bg-black/20 hover:border-[#185FA5]/60 hover:bg-black/30'
    : 'border-slate-200 bg-slate-50 hover:border-[#185FA5]/60 hover:bg-blue-50';

  const dragging = darkMode
    ? 'border-[#185FA5] bg-[#185FA5]/10'
    : 'border-[#185FA5] bg-blue-50';

  const labelCls = darkMode ? 'block text-xs text-gray-400 mb-1.5' : 'block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2';

  return (
    <div>
      {label && <label className={labelCls}>{label}</label>}

      {/* Preview or drop zone */}
      {value && !uploading ? (
        <div className={`relative ${height} rounded-xl overflow-hidden group`}>
          <img src={value} alt="Uploaded" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="bg-white text-slate-900 font-bold px-4 py-2 rounded-full text-xs flex items-center gap-1.5 hover:bg-gray-100 transition-colors"
            >
              <Upload size={14}/> Change
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="bg-red-500 text-white font-bold px-4 py-2 rounded-full text-xs flex items-center gap-1.5 hover:bg-red-600 transition-colors"
            >
              <X size={14}/> Remove
            </button>
          </div>
          <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
            <CheckCircle2 size={14}/>
          </div>
        </div>
      ) : (
        <div
          className={`${base} ${dragOver ? dragging : idle} ${height} flex flex-col items-center justify-center px-4 text-center`}
          onClick={() => !uploading && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-3 w-full max-w-[180px]">
              <Loader2 size={28} className="text-[#185FA5] animate-spin" />
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full bg-[#185FA5] transition-all duration-200 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>
                Uploading {progress}%…
              </span>
            </div>
          ) : (
            <>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${darkMode ? 'bg-white/10' : 'bg-slate-200'}`}>
                <ImageIcon size={22} className={darkMode ? 'text-gray-400' : 'text-slate-400'} />
              </div>
              <p className={`text-sm font-bold mb-1 ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                Click or drag image here
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-slate-400'}`}>
                PNG, JPG, WEBP up to 10 MB
              </p>
            </>
          )}
        </div>
      )}

      {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleInputChange}
      />

      {/* URL fallback */}
      <div className="mt-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="…or paste an image URL"
          className={`w-full text-xs px-3 py-2 rounded-lg outline-none transition-colors ${
            darkMode
              ? 'bg-black/20 border border-white/10 text-gray-300 placeholder-gray-600 focus:border-[#185FA5]/60'
              : 'bg-white border border-slate-200 text-slate-700 placeholder-slate-400 focus:border-[#185FA5]'
          }`}
        />
      </div>
    </div>
  );
};

export default CloudinaryImageUpload;
