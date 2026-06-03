import React from 'react';
import { motion } from 'framer-motion';

import liuhePortrait from '../assets/liuhe-portrait.jpg';

const AboutLiuHe = () => {
  const timeline = [
    { year: '公元前92年', event: '生于昌邑', description: '刘贺出生在昌邑王府，是汉武帝之孙、昌邑哀王刘髆之子。' },
    { year: '公元前88年', event: '继承昌邑王', description: '父亲去世，年仅五岁的刘贺继承昌邑王爵位。' },
    { year: '公元前74年', event: '入京为帝', description: '汉昭帝崩无子，大将军霍光迎立刘贺为帝，史称“汉废帝”。' },
    { year: '在位27天', event: '被废免爵', description: '因“荒淫无道”等一千多项罪名被霍光废黜，逐回昌邑，爵位被削。' },
    { year: '公元前63年', event: '封海昏侯', description: '汉宣帝继位，封刘贺为海昏侯，封地在豫章郡（今江西南昌）。' },
    { year: '公元前59年', event: '去世归葬', description: '刘贺去世，葬于封地，海昏侯国随之废除。' },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-20 max-w-7xl mx-auto bg-museum-paper">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left Side: Story & Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="text-museum-gold text-lg font-serif font-bold tracking-widest uppercase">
              第一章 · 海昏侯其人
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-extrabold text-museum-dark leading-tight">
              刘贺：从帝王到列侯 <br /> 
              <span className="text-museum-gold">他的一生跌宕起伏</span>
            </h2>
          </div>

          {/* Liu He Portrait */}
          <div className="relative group max-w-sm mx-auto md:mx-0">
            <div className="absolute inset-0 bg-emerald-600/20 rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500" />
            <img 
              src={liuhePortrait} 
              alt="海昏侯刘贺画像" 
              className="relative z-10 rounded-2xl shadow-xl border-4 border-white transition-all duration-700"
            />
            <p className="mt-4 text-center text-sm italic text-emerald-800/50 font-serif">
              汉废帝 · 海昏侯刘贺画像
            </p>
          </div>

          <div className="prose prose-lg text-museum-dark/70 font-sans leading-loose space-y-6">
            <p>
              刘贺（公元前92年－公元前59年），西汉第九位皇帝。他是汉武帝刘彻之孙，第一代昌邑王刘髆之子。
            </p>
            <p>
              他的一生经历了从王到帝，再从帝到平民，最后被封为侯的极端跨越。这种独特的身份转变，使得他的墓葬规格极其特殊，既有王侯的排场，又隐含着被贬后的无奈。
            </p>
          </div>
        </motion.div>

        {/* Right Side: Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative pt-12"
        >
          <div className="absolute left-4 md:left-8 top-12 bottom-0 w-0.5 bg-museum-gold/30" />
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="relative pl-12 md:pl-20 group">
                <div className="absolute left-2.5 md:left-6 top-2 w-3.5 h-3.5 rounded-full bg-museum-gold border-4 border-museum-paper group-hover:scale-150 transition-transform duration-300 z-10" />
                <div className="space-y-2">
                  <span className="text-museum-gold font-serif font-bold text-lg">{item.year}</span>
                  <h3 className="text-2xl font-serif font-extrabold text-museum-dark group-hover:text-museum-gold transition-colors">{item.event}</h3>
                  <p className="text-museum-dark/60 font-sans leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutLiuHe;
