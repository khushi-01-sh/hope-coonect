import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Shirt, Apple, BookOpen, Check, Package, Home } from 'lucide-react';
import { useAppContext } from '../App';
import { DonationType } from '../types';

const DonationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { orphanages, addDonation } = useAppContext();
  const orphanage = orphanages.find(o => o.id === id);

  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<DonationType | null>(null);
  const [details, setDetails] = useState('');
  const [donorName, setDonorName] = useState('');

  if (!orphanage) return <div>Orphanage not found</div>;

  const donationOptions = [
    { type: DonationType.FOOD, icon: <Apple />, label: "Food & Nutrition" },
    { type: DonationType.CLOTHES, icon: <Shirt />, label: "Clothes & Wearables" },
    { type: DonationType.EDUCATION, icon: <BookOpen />, label: "Education Materials" },
    { type: DonationType.SHELTER, icon: <Home />, label: "Shelter Supplies" },
    { type: DonationType.OTHER, icon: <Package />, label: "Other Supplies" },
  ];

  /* 
     Ideally, you should use environment variables for keys:
     const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;

    // Send Email Notification
    const serviceId = 'service_khushi_mail2003';
    const templateId = 'template_sbe790x';
    const publicKey = '88ImdHRezhdXkliB9';

    // Mapping to the generic template fields (which likely expects user_firstname, message, etc.)
    const templateParams = {
      user_firstname: donorName || 'Anonymous', // Mapping donor name to firstname field
      user_email: 'noreply@hopeconnect.org', // Fallback as we don't capture donor email in this specific form
      message: `New Donation Request for ${orphanage.name}!\n\nType: ${selectedType}\nDetails: ${details}\n\nPlease contact the donor to coordinate.`
    };

    addDonation({
      id: Math.random().toString(36).substr(2, 9),
      orphanageId: orphanage.id,
      orphanageName: orphanage.name,
      donorName: donorName || 'Anonymous',
      type: selectedType,
      amountOrDescription: details,
      date: new Date().toISOString()
    });

    setStep(3); // Success

    // Actually sending
    import('@emailjs/browser').then(emailjs => {
      emailjs.default.send(serviceId, templateId, templateParams, publicKey)
        .then(res => console.log('Email sent:', res.status, res.text))
        .catch(err => console.error('Email failed:', err));
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-2xl mx-auto px-4">

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className={`text-xs font-semibold uppercase ${step >= 1 ? 'text-teal-600' : 'text-slate-400'}`}>Material Type</span>
            <span className={`text-xs font-semibold uppercase ${step >= 2 ? 'text-teal-600' : 'text-slate-400'}`}>Request Details</span>
            <span className={`text-xs font-semibold uppercase ${step >= 3 ? 'text-teal-600' : 'text-slate-400'}`}>Success</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500 transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-slate-900 p-8 text-center">
            <h1 className="text-2xl font-bold text-white mb-2">Donate Supplies to {orphanage.name}</h1>
            <p className="text-slate-400 text-sm">We only accept material supplies. No monetary donations.</p>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-slate-800 text-center">What supplies do you want to donate?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {donationOptions.map((opt) => (
                    <button
                      key={opt.type}
                      onClick={() => {
                        setSelectedType(opt.type);
                        setStep(2);
                      }}
                      className="flex flex-col items-center justify-center p-6 border-2 border-slate-100 rounded-xl hover:border-teal-500 hover:bg-teal-50 transition group"
                    >
                      <div className="text-slate-400 group-hover:text-teal-600 mb-3 transform group-hover:scale-110 transition">
                        {React.cloneElement(opt.icon as any, { size: 32 })}
                      </div>
                      <span className="font-semibold text-slate-700 group-hover:text-teal-800">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl text-sm text-blue-700 mb-6">
                  <strong>Note:</strong> Please describe the items clearly. Our team will review your request and contact you to coordinate the drop-off or pickup.
                </div>

                <h2 className="text-xl font-semibold text-slate-800">
                  Item Details
                </h2>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Description & Quantity
                  </label>
                  <textarea
                    required
                    rows={3}
                    className="w-full p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    placeholder="e.g. 10 Winter Jackets (Size M), 2 Boxes of Textbooks"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Your Name (Optional)</label>
                  <input
                    type="text"
                    className="w-full p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    placeholder="Leave empty to donate anonymously"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-4 text-slate-600 font-semibold hover:bg-slate-50 rounded-xl transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition shadow-md"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="text-green-600 w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Submitted!</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                  Thank you for your kindness. We have received your request to donate <strong>{selectedType}</strong>.
                  <br /><br />
                  Our team will contact you shortly to verify the items and arrange a pickup/delivery time.
                </p>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => navigate('/impact')}
                    className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition"
                  >
                    See Impact Dashboard
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    className="text-teal-600 font-semibold hover:underline"
                  >
                    Return Home
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;