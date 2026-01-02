import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, ChevronRight, AlertCircle, Filter } from 'lucide-react';
import { useAppContext } from '../App';

const ListingPage: React.FC = () => {
  const { orphanages, locationQuery } = useAppContext();
  const navigate = useNavigate();
  const [ageFilter, setAgeFilter] = useState<string>('all');

  const ageRanges = [
    { label: 'All Ages', value: 'all' },
    { label: '0-5 Years (Toddlers)', value: '0-5', min: 0, max: 5 },
    { label: '6-10 Years (Young Children)', value: '6-10', min: 6, max: 10 },
    { label: '11-15 Years (Early Teens)', value: '11-15', min: 11, max: 15 },
    { label: '16+ Years (Young Adults)', value: '16-plus', min: 16, max: 20 }
  ];

  const filteredOrphanages = orphanages.filter(item => {
    const range = ageRanges.find(r => r.value === ageFilter);
    if (!range || range.value === 'all') return true;

    // Check for overlap: (StartA <= EndB) and (EndA >= StartB)
    // Here: (item.minAge <= range.max) && (item.maxAge >= range.min)

    const rangeMin = range.min!;
    const rangeMax = range.max!;

    return (item.minAge <= rangeMax) && (item.maxAge >= rangeMin);
  });

  if (orphanages.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-orange-100 p-4 rounded-full mb-4">
          <AlertCircle className="w-12 h-12 text-orange-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">No orphanages found</h2>
        <p className="text-slate-600 mb-6">We couldn't find any listings for "{locationQuery}".</p>
        <button
          onClick={() => navigate('/find')}
          className="text-teal-600 font-semibold hover:underline"
        >
          Try a different location
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Orphanages in {locationQuery}</h1>
            <p className="text-slate-500 mt-1">Found {filteredOrphanages.length} centers needing support</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4 md:mt-0">
            {/* Age Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
              <select
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white text-slate-700 appearance-none cursor-pointer"
              >
                {ageRanges.map((range) => (
                  <option key={range.label} value={range.value}>{range.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => navigate('/find')}
              className="text-teal-600 font-medium hover:text-teal-700 text-sm flex items-center justify-center"
            >
              Change Location
            </button>
          </div>
        </div>

        {filteredOrphanages.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No orphanages match the selected age range.</p>
            <button
              onClick={() => setAgeFilter('all')}
              className="mt-4 text-teal-600 font-semibold hover:underline"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOrphanages.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 cursor-pointer flex flex-col"
                onClick={() => navigate(`/detail/${item.id}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex justify-between items-end">
                    <span className="text-white text-xs font-semibold uppercase tracking-wider bg-teal-500 px-2 py-1 rounded-md">Verified</span>
                    <span className="text-white text-xs font-medium bg-black/50 px-2 py-1 rounded-md backdrop-blur-sm">
                      Ages {item.minAge}-{item.maxAge}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {item.name}
                  </h3>

                  <div className="flex items-start gap-2 text-slate-500 text-sm mb-4">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-2">{item.address}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 text-sm mb-4 bg-slate-50 p-2 rounded-lg w-fit">
                    <Users size={16} className="text-teal-500" />
                    <span className="font-semibold">{item.childCount} Children</span>
                  </div>

                  <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-1">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-400 font-medium uppercase">Urgent Need</span>
                      <span className="text-sm font-semibold text-orange-600">
                        {item.urgentNeeds[0]?.item || "General Support"}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-teal-500 group-hover:text-white transition-colors">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListingPage;
