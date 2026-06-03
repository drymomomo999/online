import React from 'react';
import { motion } from 'framer-motion';

import layoutImg from '../assets/excavation-layout.png';

const ExcavationProcess = () => {
  const steps = [
    {
      year: '2011年3月',
      title: '村民发现盗洞',
      content: '南昌新建区墎墩山村民发现一处幽深的盗洞，深度达14.8米。'
    },
    {
      year: '2011年4月',
      title: '抢救性发掘启动',
      content: '江西省文物考古研究所接到举报后，迅速组建考古队进行现场勘探。'
    },
    {
      year: '2014年',
      title: '主墓发掘正式开始',
      content: '在对周边墓园和车马坑进行勘探后，开始对海昏侯主墓进行系统发掘。'
    },
    {
      year: '2015年11月',
      title: '主椁室开启',
      content: '开启主椁室，出土了大量精美青铜器、金器及著名的“孔子屏风”。'
    },
    {
      year: '2016年3月',
      title: '确认墓主身份',
      content: '通过出土的玉印“刘贺”二字，最终确认墓主为汉废帝刘贺。'
    }
  ];

  return (
    <section id="excavation" className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <span className="text-museum-gold text-lg font-serif font-bold tracking-widest uppercase">
          考古历程 · 揭秘地宫
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-extrabold text-museum-dark">
          从盗洞发现到 <span className="text-museum-gold">惊世大发现</span>
        </h2>
        <p className="text-museum-dark/60 font-sans max-w-2xl mx-auto leading-relaxed">
          海昏侯墓的发现源于一次偶然的报案，却开启了西汉考古史上最重要的五年。
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left Side: Layout Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-museum-gold/10 rounded-2xl -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
          <img 
            src={layoutImg} 
            alt="海昏侯墓平面图" 
            className="relative z-10 rounded-2xl shadow-2xl border-4 border-white"
          />
          <div className="mt-6 text-center italic text-museum-dark/50 font-serif">
            海昏侯墓“甲”字形地宫平面布局示意图
          </div>
        </motion.div>

        {/* Right Side: Process Timeline */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-6 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-museum-gold group-hover:scale-150 transition-transform" />
                <div className="flex-grow w-0.5 bg-museum-gold/20 my-2" />
              </div>
              <div className="pb-8">
                <span className="text-museum-gold font-serif font-bold text-sm tracking-widest">{step.year}</span>
                <h3 className="text-xl font-serif font-bold text-museum-dark mt-1 group-hover:text-museum-gold transition-colors">{step.title}</h3>
                <p className="text-museum-dark/60 mt-2 font-sans leading-relaxed">{step.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Burial Details */}
      <div className="mt-20 grid md:grid-cols-3 gap-8">
        {[
          { label: '墓室结构', value: '甲字形主墓 + 车马坑' },
          { label: '墓园面积', value: '4.6万平方米' },
          { label: '出土文物', value: '1万余件（套）' }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-xl border border-museum-gold/10 text-center">
            <div className="text-museum-gold font-serif text-sm uppercase tracking-widest mb-2">{item.label}</div>
            <div className="text-2xl font-serif font-extrabold text-museum-dark">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExcavationProcess;
