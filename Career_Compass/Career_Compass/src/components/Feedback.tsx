import React, { useState } from 'react';
import { MessageCircle, Send, Star, CheckCircle } from 'lucide-react';

const Feedback: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    category: 'general',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Feedback submitted:', formData);
    setSubmitted(true);
    
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        rating: 0,
        category: 'general',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleRatingClick = (rating: number) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Thank You!</h1>
          <p className="text-slate-600 text-lg mb-6">
            Your feedback has been submitted successfully. We appreciate your input and will use it to improve CareerCompass.
          </p>
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h3 className="font-semibold text-green-800 mb-2">What happens next?</h3>
            <ul className="text-green-700 text-sm space-y-1">
              <li>• Our team will review your feedback within 24 hours</li>
              <li>• If you requested a response, we'll get back to you via email</li>
              <li>• Your suggestions will be considered for future updates</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-10">
        <div className="w-28 h-28 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl transform hover:scale-105 transition-transform duration-300">
          <MessageCircle className="w-14 h-14 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-slate-800 mb-4">We Value Your Feedback</h1>
        <p className="text-slate-600 text-lg max-w-3xl mx-auto">
          Help us improve CareerCompass by sharing your thoughts, suggestions, or reporting any issues you've encountered.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Feedback Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-400 to-pink-500 rounded-2xl shadow-lg p-10 border border-gray-100">
            <h2 className="text-2xl font-semibold text-slate-800 mb-8">Share Your Experience</h2>
            
            {/* Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-base"
                  placeholder="Enter your full name"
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
                  className="w-full px-5 py-4 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-base"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            {/* Rating */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Overall Rating *
              </label>
              <div className="flex items-center space-x-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRatingClick(star)}
                    className="transition-colors"
                  >
                    <Star
                      className={`w-9 h-9 ${
                        star <= formData.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      } hover:text-yellow-400`}
                    />
                  </button>
                ))}
                <span className="ml-4 text-sm text-slate-600 font-medium">
                  {formData.rating > 0 && (
                    <>
                      {formData.rating === 1 && 'Poor'}
                      {formData.rating === 2 && 'Fair'}
                      {formData.rating === 3 && 'Good'}
                      {formData.rating === 4 && 'Very Good'}
                      {formData.rating === 5 && 'Excellent'}
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Feedback Category */}
            <div className="mb-8">
              <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-2">
                Feedback Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none bg-white text-base"
              >
                <option value="general">General Feedback</option>
                <option value="bug">Bug Report</option>
                <option value="feature">Feature Request</option>
                <option value="content">Content Suggestion</option>
                <option value="usability">Usability Issue</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-5 py-4 rounded-lg border border-gray-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none resize-none text-base"
                placeholder="Please share your detailed feedback, suggestions, or describe any issues you've encountered..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!formData.name || !formData.email || !formData.message || formData.rating === 0}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 text-lg"
            >
              <span>Send Feedback</span>
              <Send className="w-5 h-5" />
            </button>

            <p className="text-sm text-slate-200 mt-4">
              * Required fields. Your feedback will be reviewed by our team and may be used to improve the platform.
            </p>
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
  {/* Quick Feedback Options */}
<div className="relative overflow-hidden rounded-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-br from-blue-100 to-blue-200 opacity-90 border border-blue-200">
 
  <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 opacity-25 rounded-2xl"></div>
  <div className="relative">
    <h3 className="font-semibold text-slate-800 mb-4">Quick Feedback</h3>
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setFormData(prev => ({ ...prev, message: 'Great job! Everything works perfectly', category: 'general' }))}
        className="w-full text-left p-3 bg-white/70 rounded-xl text-blue-700 hover:bg-white/90 transition-colors text-sm backdrop-blur-sm"
      >
        👍 Great job! Everything works perfectly
      </button>
      <button
        type="button"
        onClick={() => setFormData(prev => ({ ...prev, message: 'I have a feature suggestion', category: 'feature' }))}
        className="w-full text-left p-3 bg-white/70 rounded-xl text-blue-700 hover:bg-white/90 transition-colors text-sm backdrop-blur-sm"
      >
        💡 I have a feature suggestion
      </button>
      <button
        type="button"
        onClick={() => setFormData(prev => ({ ...prev, message: 'I found a bug or error', category: 'bug' }))}
        className="w-full text-left p-3 bg-white/70 rounded-xl text-blue-700 hover:bg-white/90 transition-colors text-sm backdrop-blur-sm"
      >
        🐛 I found a bug or error
      </button>
      <button
        type="button"
        onClick={() => setFormData(prev => ({ ...prev, message: 'More content needed in specific area', category: 'content' }))}
        className="w-full text-left p-3 bg-white/70 rounded-xl text-blue-700 hover:bg-white/90 transition-colors text-sm backdrop-blur-sm"
      >
        📚 More content needed in specific area
      </button>
    </div>
  </div>
</div>

{/* Contact Information */}
<div className="relative overflow-hidden rounded-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-br from-green-300 to-blue-400 opacity-90 border border-gray-300 shadow-sm">
  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 opacity-25 rounded-2xl"></div>
  <div className="relative">
    <h3 className="font-semibold text-slate-800 mb-4">Other Ways to Reach Us</h3>
    <div className="space-y-3 text-sm text-slate-600">
      <div>
        <strong>Email:</strong><br />
        feedback@careercompass.com
      </div>
      <div>
        <strong>Response Time:</strong><br />
        Within 24-48 hours
      </div>
      <div>
        <strong>Office Hours:</strong><br />
        Monday - Friday, 9 AM - 6 PM EST
      </div>
    </div>
  </div>
</div>

{/* FAQ */}
<div className="relative overflow-hidden rounded-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-br from-purple-100 to-purple-200 opacity-90 border border-gray-200 shadow-sm">
  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 opacity-25 rounded-2xl"></div>
  <div className="relative">
    <h3 className="font-semibold text-slate-800 mb-4">Frequently Asked</h3>
    <div className="space-y-3 text-sm">
      <div>
        <strong className="text-slate-700">How is my feedback used?</strong>
        <p className="text-slate-600 mt-1">We review all feedback to improve our platform and prioritize new features.</p>
      </div>
      <div>
        <strong className="text-slate-700">Will I get a response?</strong>
        <p className="text-slate-600 mt-1">Yes, we respond to all feedback within 24-48 hours.</p>
      </div>
    </div>
  </div>
</div>


        </div>
      </div>
    </div>
  );
};

export default Feedback;
