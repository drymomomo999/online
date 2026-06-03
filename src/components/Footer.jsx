import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 bg-museum-dark text-museum-paper/40 text-center font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <p className="text-museum-gold font-serif font-bold text-lg tracking-widest uppercase">
          大汉海昏侯线上博物馆
        </p>
        <p>© 2026 大汉海昏侯线上博物馆 版权所有</p>
        <p className="text-xs">
          本站仅供学术交流与展示，相关图片及文字资料均来源于考古研究报告及公开报道。
        </p>
      </div>
    </footer>
  );
};

export default Footer;
