import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

import heroImage from '../assets/hero-main.jpg';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
      {/* Background with Overlay */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-110"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          filter: 'brightness(0.4)',
          y: y1
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 px-6"
      >
        <span className="text-emerald-500 text-lg md:text-xl font-serif tracking-widest uppercase mb-4 block">
          走进大汉 · 揭秘海昏
        </span>
        <h1 className="text-5xl md:text-8xl font-serif font-extrabold text-museum-paper tracking-tighter mb-6">
          海昏侯墓 <span className="text-emerald-500">线上博物馆</span>
        </h1>
        <p className="text-lg md:text-2xl text-museum-paper/80 font-sans max-w-2xl mx-auto leading-relaxed mb-10">
          跨越两千年的时光，带你走进汉废帝刘贺的传奇一生。
          <br className="hidden md:block" />
          探寻中国迄今为止发现的保存最好、结构最完整、功能布局最清晰、祭祀体系最完备的西汉列侯墓园。
        </p>

        <motion.a
          href="#about"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-500 transition-all shadow-lg"
        >
          开始参观
        </motion.a>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-museum-paper/60 flex flex-col items-center"
      >
        <span className="text-sm font-serif mb-2 tracking-widest">向下滚动</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
