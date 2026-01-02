import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Users, Phone, Mail, Clock, CheckCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../App';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { orphanages, setSelectedOrphanage } = useAppContext();
  
  const orphanage = orphanages.find(o => o.id === id);

  useEffect(() => {
    if (orphanage) {
      setSelectedOrphanage(orphanage);
    } else {
        // Fallback if accessed directly (simple redirect for this demo)
        navigate('/find');
    }
  }, [orphanage, setSelectedOrphanage, navigate]);

  if (!orphanage) return null;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Image */}
      <div className="relative h-[400px] w-full">
        <img 
          src={orphanage.imageUrl} 
          alt={orphanage.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        
        <div className="absolute top-6 left-6">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-white bg-black/30 hover:bg-black/50 backdrop-blur-md px-4 py-2 rounded-full transition"
            >
                <ArrowLeft size={18} /> Back
            </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{orphanage.name}</h1>
          <div className="flex flex-wrap gap-6 text-white/90">
             <div className="flex items-center gap-2">
                <MapPin size={20} className="text-teal-400" />
                <span className="text-lg">{orphanage.location}</span>
             </div>
             <div className="flex items-center gap-2">
                <Users size={20} className="text-teal-400" />
                <span className="text-lg">{orphanage.childCount} Children</span>
             </div>
             <div className="flex items-center gap-2">
                <Clock size={20} className="text-teal-400" />
                <span className="text-lg">Founded {orphanage.foundedYear}</span>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Details */}
            <div className="lg:col-span-2 space-y-8">
                {/* About Section */}
                <div className="bg-white rounded-2xl shadow-sm p-8">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">About the Home</h2>
                    <p className="text-slate-600 leading-relaxed text-lg mb-6">
                        {orphanage.description}
                    </p>
                    <div className="p-4 bg-teal-50 rounded-xl border border-teal-100">
                        <h3 className="text-teal-800 font-semibold mb-2">Our History</h3>
                        <p className="text-teal-700">{orphanage.history}</p>
                    </div>
                </div>

                {/* Urgent Needs Section */}
                <div className="bg-white rounded-2xl shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-orange-100 p-2 rounded-lg">
                            <AlertTriangle className="text-orange-600" size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Current Urgent Needs</h2>
                    </div>
                    
                    <div className="space-y-4">
                        {orphanage.urgentNeeds.map((need, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition">
                                <div>
                                    <h4 className="font-semibold text-slate-900 text-lg">{need.item}</h4>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
                                        need.urgency === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {need.urgency} Priority
                                    </span>
                                </div>
                                <div className="text-right">
                                    <span className="block text-slate-500 text-sm">Required</span>
                                    <span className="block font-bold text-slate-800 text-xl">{need.quantity}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Column: Action & Contact */}
            <div className="lg:col-span-1 space-y-8">
                {/* Donate Card */}
                <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-teal-500 sticky top-24">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Make a Difference</h3>
                    <p className="text-slate-500 mb-6">Your contribution directly supports the {orphanage.childCount} children living here.</p>
                    
                    <button 
                        onClick={() => navigate(`/donate/${orphanage.id}`)}
                        className="w-full bg-teal-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-teal-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mb-4"
                    >
                        Donate Now
                    </button>
                    <p className="text-center text-xs text-slate-400">Secure donation · Tax deductible</p>

                    <div className="mt-8 pt-8 border-t border-slate-100">
                        <h4 className="font-semibold text-slate-900 mb-4">Contact Information</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-slate-600">
                                <MapPin size={18} className="text-slate-400" />
                                <span className="text-sm">{orphanage.address}</span>
                            </div>
                             <div className="flex items-center gap-3 text-slate-600">
                                <Mail size={18} className="text-slate-400" />
                                <span className="text-sm">{orphanage.contactEmail}</span>
                            </div>
                             <div className="flex items-center gap-3 text-slate-600">
                                <Phone size={18} className="text-slate-400" />
                                <span className="text-sm">{orphanage.contactPhone}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Verification Badge */}
                 <div className="bg-blue-50 rounded-2xl p-6 flex items-start gap-4">
                    <CheckCircle className="text-blue-600 flex-shrink-0" size={24} />
                    <div>
                        <h4 className="font-semibold text-blue-900">Verified Organization</h4>
                        <p className="text-blue-700 text-sm mt-1">This orphanage has been vetted for transparency and child safety standards.</p>
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
