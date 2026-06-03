import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Printer } from 'lucide-react';
import { artifactsData } from '../data';

const ArtifactDetail = () => {
  const { id } = useParams();
  const artifact = useMemo(() => artifactsData.find(a => a.id === id), [id]);
  const [actionMessage, setActionMessage] = useState('');
  const messageTimerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    return () => {
      if (messageTimerRef.current) {
        window.clearTimeout(messageTimerRef.current);
      }
    };
  }, []);

  const showMessage = (message) => {
    setActionMessage(message);
    if (messageTimerRef.current) {
      window.clearTimeout(messageTimerRef.current);
    }
    messageTimerRef.current = window.setTimeout(() => setActionMessage(''), 2500);
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = {
      title: artifact.name,
      text: artifact.shortDesc,
      url
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        showMessage('已打开系统分享');
        return;
      }
    } catch (error) {
      if (error?.name === 'AbortError') {
        showMessage('已取消分享');
        return;
      }
    }

    try {
      await copyToClipboard(url);
      showMessage('链接已复制，可直接粘贴分享');
    } catch {
      showMessage('分享失败，请手动复制地址栏链接');
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      showMessage('无法触发打印，请使用浏览器菜单打印');
    }
  };

  if (!artifact) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-museum-dark font-serif">
        <h2 className="text-4xl mb-6">文物信息未找到</h2>
        <Link to="/" className="text-museum-gold hover:underline">返回首页</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-museum-paper">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-end pb-12 px-6 md:px-20 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ 
            backgroundImage: `url(${artifact.images[0]})`,
            filter: 'brightness(0.5)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-museum-paper/80 hover:text-museum-gold transition-colors font-sans text-sm mb-4"
            >
              <ArrowLeft size={16} /> 返回馆藏列表
            </Link>
            <h1 className="text-5xl md:text-7xl font-serif font-extrabold text-white tracking-tight">
              {artifact.name}
            </h1>
            <p className="text-xl md:text-2xl text-museum-paper/90 font-sans max-w-2xl italic">
              {artifact.shortDesc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <main className="max-w-7xl mx-auto py-20 px-6 md:px-20">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left: Main Description */}
          <div className="lg:col-span-2 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-serif font-bold text-museum-dark border-b-2 border-museum-gold/30 pb-4">
                文物详述
              </h2>
              <div className="prose prose-lg max-w-none text-museum-dark/80 font-sans leading-loose space-y-6">
                <p className="text-xl font-bold text-museum-gold">
                  {artifact.significance}
                </p>
                <div className="whitespace-pre-line">
                  {artifact.details}
                </div>
              </div>
            </motion.div>

            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {artifact.images.slice(1).map((img, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-xl overflow-hidden shadow-lg border border-museum-gold/10"
                >
                  <img src={img} alt={`${artifact.name} 细节图 ${idx + 1}`} className="w-full h-auto" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Info Sidebar */}
          <aside className="space-y-10">
            <div className="bg-white p-8 rounded-2xl border border-museum-gold/10 shadow-sm space-y-8 sticky top-32">
              <div>
                <h3 className="text-sm font-serif font-bold text-museum-gold uppercase tracking-widest mb-4">基本属性</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-museum-gold/5 pb-2">
                    <span className="text-museum-dark/50">出土地点</span>
                    <span className="text-museum-dark font-bold">江西南昌海昏侯墓</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-museum-gold/5 pb-2">
                    <span className="text-museum-dark/50">所属年代</span>
                    <span className="text-museum-dark font-bold">西汉（公元前206年-公元8年）</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-museum-gold/5 pb-2">
                    <span className="text-museum-dark/50">文物功能</span>
                    <span className="text-museum-dark font-bold">{artifact.function}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-museum-gold/10">
                <h3 className="text-sm font-serif font-bold text-museum-gold uppercase tracking-widest mb-4">交互选项</h3>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex-1 flex items-center justify-center gap-2 bg-museum-gold text-museum-dark py-3 rounded-lg font-bold hover:bg-museum-gold/90 transition-all"
                  >
                    <Share2 size={18} /> 分享
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex-1 flex items-center justify-center gap-2 border border-museum-gold text-museum-gold py-3 rounded-lg font-bold hover:bg-museum-gold/10 transition-all"
                  >
                    <Printer size={18} /> 打印
                  </button>
                </div>
                {actionMessage ? (
                  <div className="mt-4 text-sm text-museum-dark/60 font-sans">
                    {actionMessage}
                  </div>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default ArtifactDetail;
