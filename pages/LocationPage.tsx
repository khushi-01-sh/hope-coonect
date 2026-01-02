import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, Loader2 } from 'lucide-react';
import { useAppContext } from '../App';
import { fetchOrphanagesByLocation } from '../services/geminiService';

const LocationPage: React.FC = () => {
  const [inputLocation, setInputLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { setLocationQuery, setOrphanages } = useAppContext();
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputLocation.trim()) return;

    setIsLoading(true);
    setLocationQuery(inputLocation);

    try {
      // Simulate network delay for better UX feel
      const data = await fetchOrphanagesByLocation(inputLocation);
      setOrphanages(data);
      navigate('/list');
    } catch (error) {
      console.error("Failed to fetch", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-teal-600 p-8 text-center">
            <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
              <MapPin className="text-white w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Where are you located?</h2>
            <p className="text-teal-100">We'll find the closest orphanages that need your help.</p>
          </div>
          
          <div className="p-8">
            <form onSubmit={handleSearch} className="space-y-6">
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-2">
                  Enter City, State, or Zip Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    id="location"
                    className="block w-full pl-10 pr-3 py-4 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition shadow-sm"
                    placeholder="e.g. Los Angeles, CA"
                    value={inputLocation}
                    onChange={(e) => setInputLocation(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !inputLocation.trim()}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-semibold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                    Searching nearby...
                  </>
                ) : (
                  'Find Orphanages'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-400">
                Popular searches: New York, London, Mumbai, Nairobi
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;
