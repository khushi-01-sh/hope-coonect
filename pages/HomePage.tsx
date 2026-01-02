import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShieldCheck, Users, MapPin } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/237/1920/1080" 
            alt="Happy children" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Share a Little, <br />
            <span className="text-teal-400">Change a Life Forever</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 mb-8 max-w-2xl leading-relaxed">
            Connect directly with local orphanages. Your donation of food, clothes, or essential supplies can bring a smile to a child's face today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/find" 
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-slate-900 bg-teal-400 hover:bg-teal-300 transition-transform transform hover:-translate-y-1 shadow-lg"
            >
              Start Donating
              <ArrowRight className="ml-2 -mr-1" size={20} />
            </Link>
            <Link 
              to="/impact" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-bold rounded-full text-white hover:bg-white hover:text-slate-900 transition-colors"
            >
              See Our Impact
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why Donate Through HopeConnect?</h2>
            <p className="mt-4 text-slate-600">We ensure transparency and direct impact.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="bg-teal-100 p-4 rounded-full mb-6 text-teal-600">
                <MapPin size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Location Based</h3>
              <p className="text-slate-600">Find orphanages in your own neighborhood. Support the community around you.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="bg-orange-100 p-4 rounded-full mb-6 text-orange-600">
                <ShieldCheck size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Verified Centers</h3>
              <p className="text-slate-600">Every orphanage listed is verified for safety, hygiene, and genuine needs.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="bg-blue-100 p-4 rounded-full mb-6 text-blue-600">
                <Users size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Direct Connection</h3>
              <p className="text-slate-600">Contact orphanages directly. No middlemen, ensuring 100% of your help reaches them.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Call to Action */}
      <section className="bg-slate-900 py-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-8">Ready to make a difference?</h2>
            <Link to="/find" className="text-teal-400 font-semibold text-lg hover:text-teal-300 underline underline-offset-4">
               Find an orphanage near you &rarr;
            </Link>
         </div>
      </section>
    </div>
  );
};

export default HomePage;