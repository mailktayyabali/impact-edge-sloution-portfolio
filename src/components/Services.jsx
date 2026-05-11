import { motion } from 'framer-motion';
import { PenTool, LayoutTemplate, TrendingUp, Check } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <PenTool className="w-6 h-6" />,
      title: 'Brand Strategy & Design',
      desc: "We don't just create logos—we build brand stories that resonate. Our strategic approach combines timeless design principles with modern trends to make your brand unforgettable.",
      features: ['Custom Logo Design', 'Brand Identity Systems', 'Marketing Collateral', 'Brand Strategy Consulting']
    },
    {
      icon: <LayoutTemplate className="w-6 h-6" />,
      title: 'Web Development',
      desc: "Fast, beautiful, and conversion-focused websites. We use the latest technologies to create digital experiences that not only look great but actually drive business results.",
      features: ['Custom Website Design', 'E-commerce Solutions', 'Mobile-First Development', 'SEO Optimization']
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Digital Marketing',
      desc: "Data-driven campaigns that deliver real growth. Our team stays ahead of algorithm changes and platform updates to ensure your marketing budget works harder for you.",
      features: ['Meta & Google Ads', 'Social Media Marketing', 'Content Strategy', 'Performance Analytics']
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl mb-4">
            Our <span className="text-accent-indigo">Services</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Comprehensive digital solutions designed to scale your business unrestrictedly. We understand Pakistani business culture and market dynamics to deliver tailored solutions that work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-accent-indigo/30 transition-all duration-300 flex flex-col"
            >
              {/* Shine overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="w-14 h-14 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo mb-6 group-hover:bg-accent-indigo group-hover:text-white transition-all duration-300 group-hover:scale-110">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-text-primary">{service.title}</h3>
              
              <p className="text-text-secondary text-[0.95rem] leading-relaxed mb-6 flex-grow">
                {service.desc}
              </p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-[0.95rem] font-medium text-text-primary">
                    <Check className="w-4 h-4 text-accent-indigo" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <a 
                  href="#contact" 
                  className="inline-flex items-center px-5 py-2 border border-gray-300 text-sm font-semibold rounded-lg text-text-primary hover:bg-text-primary hover:text-white hover:border-text-primary transition-colors"
                >
                  Learn More
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
