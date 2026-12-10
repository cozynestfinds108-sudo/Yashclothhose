import React, { useState } from 'react';
import { Store } from '../types';
import { X, Store as StoreIcon, Phone, MapPin, Globe } from 'lucide-react';

interface CreateStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStoreCreated: (newStore: Store) => void;
}

export const CreateStoreModal: React.FC<CreateStoreModalProps> = ({ isOpen, onClose, onStoreCreated }) => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('+91');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Uttarakhand');

  if (!isOpen) return null;

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) return;

    const newStore: Store = {
      id: `store-${Date.now()}`,
      name,
      slug,
      logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&auto=format&fit=crop&q=80',
      description: description || 'Exclusive clothing collection',
      whatsappNumber,
      address,
      city: city || 'Kashipur',
      state,
      currency: 'INR',
      theme: {
        primary: '#2563EB',
        accent: '#FF4D8D',
        badgeBg: 'bg-blue-600',
      },
      status: 'published',
      subscriptionPlanId: 'plan-growth',
      createdAt: new Date().toISOString().split('T')[0],
    };

    onStoreCreated(newStore);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#10102B] border border-indigo-800/80 rounded-2xl shadow-2xl p-6 text-white overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-indigo-900/60 mb-6">
          <div>
            <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
              Create Your Clothing Store
            </h3>
            <p className="text-xs text-indigo-300">Launch your branded e-commerce store on Shivay SaaS</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-indigo-400 hover:text-white hover:bg-indigo-900/55 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-indigo-300 mb-1">Store Name</label>
            <div className="relative">
              <StoreIcon className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
              <input
                type="text"
                required
                value={name}
                onChange={handleNameChange}
                placeholder="e.g. Royal Fashion Hub"
                className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-indigo-300 mb-1">Unique Store Slug (URL)</label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. royal-fashion-hub"
                className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-cyan-300 font-mono"
              />
            </div>
            <p className="text-[10px] text-indigo-400 mt-1">Store URL: shivaygrowthstudio.com/store/{slug || 'your-slug'}</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-indigo-300 mb-1">Store Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Specializing in ethnic wear, sarees, and bridal collections..."
              className="w-full px-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-indigo-300 mb-1">WhatsApp Order Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
                <input
                  type="text"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="+9198370XXXXX"
                  className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-indigo-300 mb-1">City</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Kashipur"
                  className="w-full pl-10 pr-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-indigo-300 mb-1">Store Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Main Bazaar, Jaspur Road"
              className="w-full px-4 py-2 bg-indigo-950/60 border border-indigo-800/80 rounded-xl text-sm focus:outline-none focus:border-cyan-400 text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:opacity-90 font-bold text-sm text-white shadow-lg shadow-cyan-500/30 transition mt-4"
          >
            Launch Store Instantly
          </button>
        </form>
      </div>
    </div>
  );
};
