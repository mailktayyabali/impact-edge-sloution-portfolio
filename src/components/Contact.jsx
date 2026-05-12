import { CheckCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-accent-indigo via-indigo-600 to-accent-blue relative overflow-hidden">
      {/* Abstract background element */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary mb-4">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            We're committed to delivering exceptional results for Pakistani businesses. Let's discuss how we can transform your business together.
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10">
            {['Free Strategy Consultation', 'Custom Growth Plan', 'No Long-term Contracts'].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-[0.95rem] font-semibold text-text-primary">
                <CheckCircle className="w-5 h-5 text-green-500" />
                {item}
              </div>
            ))}
          </div>

          <form 
            action="https://formspree.io/f/xnjwwrga"
            method="POST" 
            className="flex flex-col gap-5 max-w-xl mx-auto text-left"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-text-primary mb-1.5">Full Name</label>
              <input 
                type="text" 
                id="name"
                name="name" 
                placeholder="Enter your full name" 
                required 
                className="w-full px-6 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-accent-indigo focus:border-accent-indigo outline-none transition-all text-text-primary bg-gray-50 font-medium placeholder:text-gray-400"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-text-primary mb-1.5">Email Address</label>
              <input 
                type="email" 
                id="email"
                name="email" 
                placeholder="Enter your email address" 
                required 
                className="w-full px-6 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-accent-indigo focus:border-accent-indigo outline-none transition-all text-text-primary bg-gray-50 font-medium placeholder:text-gray-400"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-text-primary mb-1.5">Message</label>
              <textarea 
                id="message"
                name="message" 
                rows="4"
                placeholder="Describe your project or inquiry" 
                required 
                className="w-full px-6 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-accent-indigo focus:border-accent-indigo outline-none transition-all text-text-primary bg-gray-50 font-medium resize-none placeholder:text-gray-400"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full mt-2 bg-accent-indigo hover:bg-accent-blue text-white font-bold px-8 py-4 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-lg shadow-accent-indigo/30 whitespace-nowrap"
            >
              Start Your Growth Journey
            </button>
          </form>
          
          <p className="mt-8 text-sm text-text-secondary font-medium">
            Join 30+ businesses already growing with us. Average 150% increase in leads.
          </p>
        </div>
      </div>
    </section>
  );
}
