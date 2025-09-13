import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Contact Us</h1>
        <p className="text-slate-600 text-lg max-w-3xl mx-auto">
          Have questions about your career journey? Need personalized guidance? Our team of career experts 
          is here to help you navigate your path to success.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Contact Information */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-purple-200 rounded-xl shadow-sm p-6 border border-purple-500 min-h-[630px]">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">Get in Touch</h2>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">Phone</h3>
                  <p className="text-slate-600 text-sm">+1 (555) 123-4567</p>
                  <p className="text-slate-500 text-xs">Mon-Fri, 9 AM - 6 PM EST</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">Email</h3>
                  <p className="text-slate-600 text-sm">hello@careercompass.com</p>
                  <p className="text-slate-500 text-xs">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">Address</h3>
                  <p className="text-slate-600 text-sm">
                    123 Career Avenue<br />
                    Suite 500<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">Office Hours</h3>
                  <p className="text-slate-600 text-sm">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-[#83c5be] rounded-xl shadow-sm p-8 border border-cyan-800">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white"
                >
                  <option value="">Select a subject</option>
                  <option value="career-guidance">Career Guidance</option>
                  <option value="education-advice">Education Advice</option>
                  <option value="interview-coaching">Interview Coaching</option>
                  <option value="resume-review">Resume Review</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="technical-support">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none resize-none"
                  placeholder="Please describe how we can help you with your career journey..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5" />
              </button>

              <p className="text-xs text-slate-800 text-center">
                * Required fields. We respect your privacy and will never share your information.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
<div className="bg-slate-200 rounded-xl shadow-sm overflow-hidden border border-cyan-600">
  <div className="p-6 border-b border-gray-100">
    <h2 className="text-xl font-semibold text-slate-800">Find Us</h2>
    <p className="text-slate-600">Visit our office for in-person career consultations</p>
  </div>
  
  <div className="h-96 w-full">
    <iframe
      title="CareerCompass Office Map"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.619071095177!2d68.34719107444828!3d25.384080224107635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c7091dbec9a17%3A0xda868aa47bcd1e33!2sAptech%20Defence%20Hyderabad!5e0!3m2!1sen!2s!4v1757579461895!5m2!1sen!2s"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="rounded-b-xl"
    />
  </div>
</div>

      {/* FAQ Section */}
      <div className="mt-12 bg-slate-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">How quickly will I receive a response?</h3>
            <p className="text-slate-600 text-sm">We aim to respond to all inquiries within 24 hours during business days.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Do you offer one-on-one career coaching?</h3>
            <p className="text-slate-600 text-sm">Yes, we provide personalized career coaching sessions. Contact us to schedule a consultation.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Is there a cost for your services?</h3>
            <p className="text-slate-600 text-sm">Basic career guidance is free. Premium services like personal coaching have associated fees.</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Can you help with industry-specific advice?</h3>
            <p className="text-slate-600 text-sm">Absolutely! Our team has expertise across multiple industries and can provide specialized guidance.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;