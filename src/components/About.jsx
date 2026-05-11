import { motion } from 'framer-motion';
import { MapPin, Zap, Users, TrendingUp } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Local Market Expertise",
      desc: "We understand the Pakistani market deeply - from Karachi to Lahore, Islamabad to Peshawar"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Latest Technologies",
      desc: "We use cutting-edge tools and stay ahead of digital trends"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Personalized Attention",
      desc: "Every client gets dedicated focus, not just another account number"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Proven Results",
      desc: "Our track record speaks for itself with measurable growth"
    }
  ];

  const skills = [
    { name: "Digital Marketing", level: "95%" },
    { name: "Web Development", level: "90%" },
    { name: "Brand Design", level: "88%" }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl mb-6">
            Why Choose <span className="text-accent-indigo">Impact Edge</span>?
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-lg">
            We are more than just an agency; we are your growth partners. At Impact Edge, we blend creative excellence with deep understanding of the Pakistani market to deliver results that matter.
          </p>
          
          <div className="space-y-6 mb-10">
            {features.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-text-primary mb-1">{item.title}</h4>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <hr className="border-gray-100 mb-8" />
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <h4 className="text-3xl font-extrabold text-accent-indigo">150%</h4>
              <p className="text-sm text-text-secondary">Average Growth</p>
            </div>
            <div>
              <h4 className="text-3xl font-extrabold text-accent-indigo">30+</h4>
              <p className="text-sm text-text-secondary">Happy Clients</p>
            </div>
            <div>
              <h4 className="text-3xl font-extrabold text-accent-indigo">500+</h4>
              <p className="text-sm text-text-secondary">Projects Completed</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm"
        >
          {/* Visual skills display */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative w-40 h-40 rounded-full border-[8px] border-gray-200 flex items-center justify-center overflow-hidden">
              {/* Svg for dynamic loading progress look */}
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle 
                  cx="50" cy="50" r="46" 
                  fill="transparent" 
                  stroke="#4f46e5" 
                  strokeWidth="8" 
                  strokeDasharray="289"
                  strokeDashoffset={289 - (289 * 85 / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-extrabold text-accent-indigo leading-tight">85%</span>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-text-secondary text-center px-4 leading-tight">
                  Client Retention
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {skills.map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm font-bold text-text-primary mb-2">
                  <span>{skill.name}</span>
                  <span>{skill.level}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.level }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                    className="h-full bg-accent-indigo rounded-full"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
