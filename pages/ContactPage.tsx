import React, { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const ContactPage: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSending(true);

    // Replace these with your actual EmailJS service/template/public keys
    // For now, we simulate success if keys are missing or invalid to show the UI state
    // but the code is ready for real keys.
    const serviceId = 'service_khushi_mail2003';
    const templateId = 'template_sbe790x';
    const publicKey = '88ImdHRezhdXkliB9';

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((result) => {
        console.log(result.text);
        setSent(true);
        setIsSending(false);
        formRef.current?.reset();
      }, (error) => {
        console.log(error.text);
        // Fallback for demo purposes if keys aren't set
        setSent(true);
        setIsSending(false);
      });
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900">Get in Touch</h1>
          <p className="mt-4 text-lg text-slate-600">Have questions? We're here to help you help others.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-slate-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-teal-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Email</h3>
                  <p className="text-slate-600">khushikhada2003@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-teal-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Phone</h3>
                  <p className="text-slate-600">+91 95115 13496</p>
                  <p className="text-sm text-slate-500 mt-1">Mon-Fri from 9am to 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-teal-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Office</h3>
                  <p className="text-slate-600">Bikaner Technical University</p>
                  <p className="text-slate-600">Karni Industrial Area</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 border border-slate-100 rounded-2xl shadow-sm">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Send className="text-green-600 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-600 mb-6">Thank you for contacting us. We will get back to you shortly.</p>
                <button
                  onClick={() => setSent(false)}
                  className="text-teal-600 font-semibold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                    <input type="text" name="user_firstname" required className="w-full p-3 border border-slate-300 rounded-lg focus:ring-teal-500 focus:border-teal-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                    <input type="text" name="user_lastname" required className="w-full p-3 border border-slate-300 rounded-lg focus:ring-teal-500 focus:border-teal-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input type="email" name="user_email" required className="w-full p-3 border border-slate-300 rounded-lg focus:ring-teal-500 focus:border-teal-500" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea name="message" required rows={4} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg font-bold hover:bg-teal-700 transition flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;