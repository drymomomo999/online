import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { artifactsData } from '../data';
import { ArrowRight } from 'lucide-react';

const Artifacts = () => {
  return (
    <section id="artifacts" className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <span className="text-museum-gold text-lg font-serif font-bold tracking-widest uppercase">
          第二章 · 出土文物
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-extrabold text-museum-dark">
          金戈铁马 <span className="text-museum-gold">璀璨华章</span>
        </h2>
        <p className="text-museum-dark/60 font-sans max-w-2xl mx-auto leading-relaxed">
          海昏侯墓共出土各类珍贵文物1万余件，涵盖金、银、铜、玉、漆木等多种类别。
          点击卡片查看详细解读。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {artifactsData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative bg-white border border-museum-gold/10 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col cursor-pointer"
          >
            <Link to={`/artifact/${item.id}`} className="block h-full flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.images[0]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-museum-dark/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <h3 className="text-3xl font-serif font-bold text-white group-hover:text-museum-gold transition-colors">{item.name}</h3>
                  <ArrowRight className="text-white group-hover:translate-x-2 transition-transform" size={24} />
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow space-y-4">
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-1.5 bg-museum-gold/10 text-museum-gold px-3 py-1 rounded-full font-bold">
                    <span>功能:</span>
                    <span className="text-museum-dark/80">{item.function}</span>
                  </div>
                </div>
                <p className="text-museum-dark/70 font-sans leading-relaxed flex-grow">
                  {item.shortDesc}
                </p>
                <div className="text-museum-gold font-bold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  查看详细讲解 <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Artifacts;
