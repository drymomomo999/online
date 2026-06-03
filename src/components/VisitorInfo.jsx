import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Ticket, Phone, Clock } from 'lucide-react';

const VisitorInfo = () => {
  const info = [
    { 
      icon: <MapPin className="text-museum-gold w-8 h-8" />, 
      title: '具体位置', 
      content: '江西省南昌市新建区大塘坪乡' 
    },
    { 
      icon: <Ticket className="text-museum-gold w-8 h-8" />, 
      title: '票价信息', 
      content: '全票 60元/人，学生/老人半价' 
    },
    { 
      icon: <Phone className="text-museum-gold w-8 h-8" />, 
      title: '联系方式', 
      content: '0791-83060001' 
    },
    { 
      icon: <Clock className="text-museum-gold w-8 h-8" />, 
      title: '开放时间', 
      content: '09:00 - 17:00 (16:00停止入场)' 
    }
  ];

  return (
    <section id="visitor" className="py-24 px-6 md:px-20 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <span className="text-museum-gold text-lg font-serif font-bold tracking-widest uppercase">
          第四章 · 线下参观
        </span>
        <h2 className="text-4xl md:text-6xl font-serif font-extrabold text-museum-dark">
          相约南昌 <span className="text-museum-gold">走进海昏</span>
        </h2>
        <p className="text-museum-dark/60 font-sans max-w-2xl mx-auto leading-relaxed">
          除了线上体验，我们诚挚邀请您亲临南昌，近距离感受大汉文明的辉煌与厚重。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {info.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex flex-col items-center text-center p-8 bg-white border border-museum-gold/10 rounded-2xl hover:shadow-xl transition-all duration-300"
          >
            <div className="mb-6 p-4 bg-museum-gold/10 rounded-full">{item.icon}</div>
            <h3 className="text-2xl font-serif font-bold text-museum-dark mb-2">{item.title}</h3>
            <p className="text-museum-dark/70 font-sans leading-relaxed">{item.content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default VisitorInfo;
