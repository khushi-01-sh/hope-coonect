import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Heart, Home, Package, Smile } from 'lucide-react';
import { useAppContext } from '../App';
import { MOCK_DONATION_CATEGORIES } from '../constants';

const ImpactPage: React.FC = () => {
  const { donations, orphanages } = useAppContext();

  const totalDonationsCount = donations.length;
  // Estimate lives impacted (mock logic for demo: 1 donation impacts ~3 kids)
  const livesImpacted = totalDonationsCount * 3 + 120; 
  // Estimate items count
  const itemsDistributed = totalDonationsCount * 12 + 540;

  const statCards = [
    { label: 'Donation Requests', value: totalDonationsCount, icon: <Heart className="text-red-500" />, sub: 'Contributions initiated' },
    { label: 'Lives Impacted', value: livesImpacted, icon: <Smile className="text-yellow-500" />, sub: 'Children supported' },
    { label: 'Items Distributed', value: itemsDistributed.toLocaleString('en-IN'), icon: <Package className="text-green-500" />, sub: 'Clothes, Books, Food kits' },
    { label: 'Orphanages', value: Math.max(orphanages.length, 3), icon: <Home className="text-blue-500" />, sub: 'Partners registered' },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Impact Dashboard</h1>
        <p className="text-slate-500 mb-12">Tracking the distribution of essential supplies.</p>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="p-4 rounded-full bg-slate-50">
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            
            {/* Donation Category Chart */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Supplies by Category</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={MOCK_DONATION_CATEGORIES}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{fontSize: 10}} interval={0} />
                            <YAxis />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                {MOCK_DONATION_CATEGORIES.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Activity List */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Material Requests</h3>
                <div className="space-y-6">
                    {donations.slice(0, 4).map((d) => (
                        <div key={d.id} className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold shrink-0">
                                {d.donorName.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-900 truncate">
                                    <span className="font-bold">{d.donorName}</span> donated <span className="text-teal-600">{d.type}</span>
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                    to {d.orphanageName}
                                </p>
                            </div>
                            <div className="text-xs text-slate-400">
                                {new Date(d.date).toLocaleDateString()}
                            </div>
                        </div>
                    ))}
                    {donations.length === 0 && <p className="text-slate-500 italic">No donations yet.</p>}
                </div>
            </div>
        </div>

        {/* Success Stories */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-4">A Story of Hope</h2>
                <p className="text-lg text-slate-300 max-w-3xl mx-auto italic mb-6">
                    "Thanks to the winter clothes donation drive organized through HopeConnect last month, 
                    45 children at Sunshine Haven are now warm and comfortable for the upcoming season. 
                    The joy on their faces when the truck arrived was priceless."
                </p>
                <div className="font-semibold text-teal-400">- Sarah Jenkins, Orphanage Director</div>
            </div>
             {/* Decorative circles */}
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>

      </div>
    </div>
  );
};

export default ImpactPage;