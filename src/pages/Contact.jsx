import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    
    const formData = new FormData(event.target);

    // ==================================================================
    // 👇 ENTER YOUR WEB3FORMS ACCESS KEY HERE 👇
    formData.append("access_key", "020357ec-ef3d-4813-8c1f-66ee3ff77a19"); 
    // ==================================================================

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully! We will contact you soon.");
      event.target.reset(); // Clear the form
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div>
            <h1 className="text-4xl font-bold text-brand-dark mb-6">Let's Discuss Your Project</h1>
            <p className="text-gray-600 text-lg mb-8">
              Ready to transform your ideas into reality? Whether you have a plan or just a concept, contact us today.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-brand-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Email Us</h3>
                  <p className="text-gray-600">contact@eterniro.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-brand-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Call Us</h3>
                  <p className="text-gray-600">+91 9511910990</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <form onSubmit={onSubmit} className="space-y-4">
              
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none" 
                  placeholder="Your Name" 
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none" 
                  placeholder="your email address"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows="4" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none" 
                  placeholder="Tell us about your project...">
                </textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full py-3 bg-brand-primary text-white font-bold rounded-lg hover:bg-blue-600 transition flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>

              {/* Result Message */}
              <div className="text-center mt-4 font-medium text-brand-dark">
                {result}
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;