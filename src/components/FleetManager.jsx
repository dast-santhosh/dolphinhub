import { useState, useEffect } from 'react';
import { subscribeToBikes, addBike, updateBike, deleteBike } from '../firebase/bikeService';
import { Plus, Edit2, Trash2, X, Save, AlertCircle } from 'lucide-react';
import CloudinaryImageUpload from './CloudinaryImageUpload';

const FleetManager = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentBike, setCurrentBike] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToBikes((data) => {
      setBikes(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const emptyBike = {
    name: '',
    type: 'Scooter',
    pricePerDay: 0,
    pricePerHour: 0,
    taxPercentage: 0,
    available: true,
    totalQuantity: 1,
    description: '',
    imageUrl: [''],
    sketchfabEmbedId: '',
    specs: { engine: '', mileage: '', color: '' },
    addons: { helmet: 0, delivery: 0, pickup: 0 }
  };

  const handleAddNew = () => {
    setCurrentBike(emptyBike);
    setIsEditing(true);
  };

  const handleEdit = (bike) => {
    // Ensure all nested fields exist for the form
    setCurrentBike({
      ...emptyBike,
      ...bike,
      specs: { ...emptyBike.specs, ...(bike.specs || {}) },
      addons: { ...emptyBike.addons, ...(bike.addons || {}) },
      imageUrl: bike.imageUrl?.length ? bike.imageUrl : ['']
    });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this bike permanently?")) {
      await deleteBike(id);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (currentBike.id) {
        await updateBike(currentBike.id, currentBike);
      } else {
        await addBike(currentBike);
      }
      setIsEditing(false);
      setCurrentBike(null);
    } catch (err) {
      alert("Failed to save bike.");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : type === 'number' ? Number(value) : value;

    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setCurrentBike(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: val
        }
      }));
    } else if (name === 'imageUrl') {
      setCurrentBike(prev => ({ ...prev, imageUrl: [val] }));
    } else {
      setCurrentBike(prev => ({ ...prev, [name]: val }));
    }
  };

  if (isEditing && currentBike) {
    return (
      <div className="bg-white/[0.05] backdrop-blur-xl border border-white/10 p-6 rounded-[20px] shadow-2xl">
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold">{currentBike.id ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
          <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white p-2">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-brand-accent font-bold uppercase tracking-wider text-sm border-b border-white/5 pb-2">Basic Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs text-gray-400 mb-1">Name</label>
                  <input required name="name" value={currentBike.name} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Type</label>
                  <select name="type" value={currentBike.type} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white [&>option]:bg-[#0f2347]">
                    <option>Scooter</option>
                    <option>Commuter</option>
                    <option>Sports</option>
                    <option>Classic</option>
                    <option>Adventure</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Total Quantity</label>
                  <input type="number" min="1" name="totalQuantity" value={currentBike.totalQuantity || 1} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" name="available" checked={currentBike.available} onChange={handleChange} className="w-4 h-4 rounded border-gray-300" />
                <label className="text-sm font-bold text-white">Available for Rent</label>
              </div>
            </div>

            {/* Pricing */}
            <div className="space-y-4">
              <h3 className="text-brand-accent font-bold uppercase tracking-wider text-sm border-b border-white/5 pb-2">Pricing & Fees (₹)</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Price / Day</label>
                  <input required type="number" name="pricePerDay" value={currentBike.pricePerDay} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Price / Hour</label>
                  <input required type="number" name="pricePerHour" value={currentBike.pricePerHour} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Tax (%)</label>
                  <input type="number" name="taxPercentage" value={currentBike.taxPercentage} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
              </div>
            </div>

            {/* Specs */}
            <div className="space-y-4">
              <h3 className="text-brand-accent font-bold uppercase tracking-wider text-sm border-b border-white/5 pb-2">Specifications</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Engine</label>
                  <input name="specs.engine" value={currentBike.specs.engine} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" placeholder="125cc" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Mileage</label>
                  <input name="specs.mileage" value={currentBike.specs.mileage} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" placeholder="45 kmpl" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Color</label>
                  <input name="specs.color" value={currentBike.specs.color} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" placeholder="Black" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description</label>
                <textarea name="description" value={currentBike.description} onChange={handleChange} rows="2" className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white"></textarea>
              </div>
            </div>

            {/* Media & Addons */}
            <div className="space-y-4">
              <h3 className="text-brand-accent font-bold uppercase tracking-wider text-sm border-b border-white/5 pb-2">Addons & Media</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Helmet (₹)</label>
                  <input type="number" name="addons.helmet" value={currentBike.addons.helmet} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Delivery (₹)</label>
                  <input type="number" name="addons.delivery" value={currentBike.addons.delivery} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Pickup (₹)</label>
                  <input type="number" name="addons.pickup" value={currentBike.addons.pickup} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" />
                </div>
              </div>
              <div className="md:col-span-2">
                  <CloudinaryImageUpload
                    label="Bike Image"
                    value={currentBike.imageUrl?.[0] || ''}
                    onChange={(url) => setCurrentBike(prev => ({ ...prev, imageUrl: [url] }))}
                    darkMode={true}
                    height="h-44"
                  />
                </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Sketchfab Embed ID (Optional)</label>
                <input name="sketchfabEmbedId" value={currentBike.sketchfabEmbedId || ''} onChange={handleChange} className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white" placeholder="<iframe...>" /></div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-white/10">
            <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">Cancel</button>
            <button type="submit" className="flex items-center gap-2 px-6 py-2 rounded-xl bg-brand-accent text-white hover:bg-[#3182ce] transition-colors font-bold shadow-[0_0_15px_rgba(74,158,255,0.3)]">
              <Save size={18} /> Save Vehicle
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Fleet Inventory</h2>
        <button onClick={handleAddNew} className="flex items-center gap-2 bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-xl font-bold hover:bg-green-500/30 transition-colors">
          <Plus size={18} /> Add Vehicle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full p-8 text-center text-gray-400">Loading fleet...</div>
        ) : bikes.length === 0 ? (
          <div className="col-span-full p-8 text-center text-gray-400">No vehicles found.</div>
        ) : (
          bikes.map(bike => (
            <div key={bike.id} className="bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:shadow-[0_0_20px_rgba(74,158,255,0.1)] transition-all flex flex-col">
              <div className="relative h-40 bg-white/5 flex items-center justify-center p-4">
                <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold border backdrop-blur-md z-20 ${
                  bike.available ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'
                }`}>
                  {bike.available ? 'AVAILABLE' : 'MAINTENANCE'}
                </span>
                <span className="absolute top-3 left-3 px-2 py-1 bg-white/10 rounded text-[10px] font-bold text-gray-300 z-20 backdrop-blur-md">
                  {bike.type}
                </span>
                <img src={bike.imageUrl?.[0] || '/hero-bike.png'} alt={bike.name} className="h-full object-contain drop-shadow-xl z-10" />
              </div>
              <div className="p-4 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-white text-lg">{bike.name}</h3>
                  <div className="text-brand-accent font-bold">₹{bike.pricePerDay}<span className="text-xs text-gray-400">/day</span></div>
                </div>
                <p className="text-xs text-gray-400 mb-4 line-clamp-2">{bike.description}</p>
                
                <div className="mt-auto flex justify-end gap-2 pt-4 border-t border-white/10">
                  <button onClick={() => handleEdit(bike)} className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors border border-blue-500/20">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDelete(bike.id)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/20">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FleetManager;
