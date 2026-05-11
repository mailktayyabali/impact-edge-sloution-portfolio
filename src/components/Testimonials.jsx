import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      text: "As a startup in Lahore, they understood our needs perfectly. Their strategic approach and attention to detail made all the difference. We've seen a 200% increase in leads!",
      author: "Sarah Ahmed",
      role: "CEO, Lahore Tech Solutions",
      initials: "SA"
    },
    {
      text: "They brought incredible energy and creativity to our Karachi-based fashion brand rebrand. The results exceeded our expectations and our sales have doubled.",
      author: "Muhammad Khan",
      role: "Founder, Karachi Fashion House",
      initials: "MK"
    },
    {
      text: "Their digital marketing strategies are top-notch for the Pakistani market. We've tried other agencies before, but Impact Edge's local market understanding delivered results we never thought possible.",
      author: "Fatima Rizvi",
      role: "Marketing Director, Islamabad Healthcare",
      initials: "FR"
    },
    {
      text: "Working with Impact Edge has been transformative for our Peshawar-based restaurant chain. Their social media campaigns increased our foot traffic by 150% and online orders by 300%.",
      author: "Ahmed Butt",
      role: "Owner, Butt's Biryani House",
      initials: "AB"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            What Our <span className="text-accent-indigo">Clients Say</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Don't just take our word for it. Here's what our clients have to say about working with our dedicated team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-[0.95rem] leading-relaxed text-text-secondary italic mb-6 flex-grow">
                "{item.text}"
              </p>
              
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-indigo to-accent-blue text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-primary">{item.author}</h4>
                  <p className="text-xs text-text-secondary">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
