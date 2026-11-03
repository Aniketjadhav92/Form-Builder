import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "Notion",
    image: "https://i.pravatar.cc/150?img=11",
    quote:
      "This platform completely transformed how our team collects feedback. The builder is incredibly intuitive and saves us hours every week.",
  },
  {
    name: "Michael Brown",
    role: "Founder",
    company: "StartupX",
    image: "https://i.pravatar.cc/150?img=15",
    quote:
      "We've replaced three different form tools with this builder. Fast, elegant and surprisingly powerful.",
  },
  {
    name: "Emily Carter",
    role: "Marketing Lead",
    company: "Slack",
    image: "https://i.pravatar.cc/150?img=32",
    quote:
      "The automation and integrations are fantastic. Everything works seamlessly and looks beautiful.",
  },
];

export default function TestimonialsSection() {
  return (
    /* Top padding completely removed (pt-0 sm:pt-0) to eliminate white gap */
    <section id="testimonials" className="relative overflow-hidden bg-white pt-0 pb-16 sm:pt-0 sm:pb-24 font-sans text-slate-900">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle,#d4d4d8 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Signature Pill Badge */}
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-primary-500 px-5 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.35)] ring-2 ring-primary-400/30 transition-all duration-300 hover:shadow-[0_8px_25px_-4px_rgba(45,91,255,0.5)] cursor-pointer mb-5"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <Sparkles className="h-3 w-3 fill-white text-white" />
            </div>
            <span>Testimonials</span>
          </motion.div>

          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl sm:leading-tight">
            Loved by teams{" "}
            <span className="relative inline-block">
              <span className="text-primary-600">
                around the world
              </span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-2.5 rounded-full bg-primary-500/15" />
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
            Thousands of creators, startups, and enterprises trust our platform every day.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary-300 hover:bg-white hover:shadow-2xl hover:shadow-primary-500/10 cursor-pointer"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-primary-100 transition-colors duration-300 group-hover:text-primary-200/80" />

              <div>
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary-400 text-primary-400 transition-transform duration-200 group-hover:scale-110"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="mt-5 text-sm font-medium italic leading-relaxed text-slate-700">
                  "{item.quote}"
                </p>
              </div>

              {/* User Meta */}
              <div className="mt-6 flex items-center border-t border-slate-100 pt-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-primary-400/20 transition-transform duration-300 group-hover:scale-105"
                />

                <div className="ml-3.5">
                  <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="font-medium text-slate-500">
                      {item.role}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="font-semibold text-primary-500">
                      {item.company}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 grid gap-6 rounded-3xl bg-slate-950 p-6 text-center text-white shadow-xl shadow-slate-950/20 sm:p-10 md:grid-cols-4"
        >
          {[
            { value: "500K+", label: "Happy Users" },
            { value: "25M+", label: "Responses" },
            { value: "120+", label: "Countries" },
            { value: "99.9%", label: "Uptime" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl p-3 transition-all duration-300 hover:bg-slate-900/80 hover:shadow-inner"
            >
              <h3 className="text-2xl font-black text-primary-400 transition-transform duration-300 group-hover:scale-105 sm:text-3xl">
                {stat.value}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-slate-400 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
