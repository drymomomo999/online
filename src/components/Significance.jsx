import React from 'react';
import { motion } from 'framer-motion';

const Significance = () => {
  const points = [
    { 
      title: '汉代侯国制度的“活化石”', 
      content: '海昏侯墓是我国迄今为止发现的保存最好、结构最完整、功能布局最清晰、祭祀体系最完备的西汉列侯墓园。它对于研究西汉时期的侯国制度、列侯墓葬的特点等具有无可替代的学术价值。'
    },
    { 
      title: '西汉考古的重大突破', 
      content: '海昏侯墓共出土各类珍贵文物1万余件，其中不乏首次发现的精美器物。这对于填补西汉考古的空白，丰富我们对西汉社会、政治、经济、文化、艺术等方面的认识，具有重大意义。'
    },
    { 
      title: '儒家文化传播的实物见证', 
      content: '墓中出土的孔子屏风、海昏侯漆器等，展现了西汉时期儒家思想在贵族阶层的普及和影响力，为研究儒学史提供了极其珍贵的实物依据。'
    }
  ];

  return (
    <section id="significance" className="py-24 px-6 md:px-20 bg-museum-dark text-museum-paper">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-12">
        <span className="text-museum-gold text-lg font-serif font-bold tracking-widest uppercase">
          第三章 · 考古意义
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-extrabold leading-tight">
          跨越千年的对话 <br /> 
          <span className="text-museum-gold">海昏侯墓的历史地位</span>
        </h2>
        <p className="text-museum-paper/60 font-sans max-w-3xl leading-relaxed">
          海昏侯墓的发现不仅是一次考古大发现，更是对西汉文明深度解读的开始。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-serif font-bold text-museum-gold">{point.title}</h3>
              <p className="text-museum-paper/70 font-sans leading-relaxed">
                {point.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Significance;
