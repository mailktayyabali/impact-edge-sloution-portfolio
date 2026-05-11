import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    // Optional handling, though Netlify parses it, standard React would handle this.
    // But to let Netlify handle it statically via DOM parsing, we render proper hidden input.
    setIsSubmitting(true);
    // Form submits naturally unless we use preventDefault, which we shouldn't if redirecting to /thank-you.html.
  };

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
            name="contact" 
            method="POST" 
            data-netlify="true" 
            netlify-honeypot="bot-field" 
            action="/thank-you.html"
            className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            {/* Honeypot */}
            <p className="hidden">
              <label>Don’t fill this out if you’re human: <input name="bot-field" /></label>
            </p>

            <input 
              type="email" 
              name="email" 
              placeholder="Enter your email to get started" 
              required 
              className="flex-grow px-6 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-accent-indigo focus:border-accent-indigo outline-none transition-all text-text-primary bg-gray-50 font-medium"
            />
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-accent-indigo hover:bg-accent-blue text-white font-bold px-8 py-4 rounded-xl transition-all transform hover:-translate-y-0.5 shadow-lg shadow-accent-indigo/30 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Start Your Growth Journey'}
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
