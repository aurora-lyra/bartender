import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Coffee, Compass, Droplet, Grid, Heart, Sliders } from 'react-feather';
import SafeImage from '../components/UI/SafeImage';
import { useArchive } from '../context/ArchiveContext';

const Home: React.FC = () => {
  const { records } = useArchive();
  const triedCount = new Set(records.map((record) => record.cocktailId)).size;
  const notesCount = records.filter((record) => record.notes?.trim()).length;

  const features = [
    { title: '酒谱库', description: '从经典到当代的杯中灵感', icon: BookOpen, link: '/recipes' },
    { title: '灵感推荐', description: '按此刻心情找到一杯酒', icon: Compass, link: '/recommendation' },
    { title: '计量助手', description: '用更准确的比例完成调制', icon: Sliders, link: '/measurement' },
    { title: '我的酒柜', description: '看见手边材料的可能性', icon: Grid, link: '/bar' },
  ];

  const gallery = [
    { src: '/images/ingredients/gin.jpg', alt: '金酒' },
    { src: '/images/ingredients/lime.jpg', alt: '青柠' },
    { src: '/images/ingredients/bourbon.jpg', alt: '波本威士忌' },
    { src: '/images/ingredients/elderflower.jpg', alt: '接骨木花' },
  ];

  return (
    <div className="home-page">
      <section className="home-hero max-w-7xl mx-auto px-4 md:px-6">
        <div className="hero-copy">
          <p className="eyebrow">BARTENDER'S NOTE · 01</p>
          <h1>把夜晚，<em>倒进一只杯子里</em></h1>
          <p className="hero-description">从手边的材料出发，发现一杯恰好属于此刻的鸡尾酒。这里收藏配方，也收藏你调出的每个夜晚。</p>
          <div className="hero-actions">
            <Link to="/recipes" className="primary-cta">浏览酒谱 <ArrowRight size={17} /></Link>
            <Link to="/recommendation" className="quiet-cta">按心情推荐</Link>
          </div>
          <div className="hero-caption"><span /> 今晚建议：从一杯 Gin &amp; Tonic 开始</div>
        </div>
        <div className="hero-visual">
          <SafeImage src="/images/editorial/midnight-coupe.png" alt="夜色酒吧中的琥珀鸡尾酒" loading="eager" className="hero-photo" />
          <div className="hero-photo-shade" />
          <p className="photo-note">MIDNIGHT<br /><i>service</i></p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 home-section">
        <div className="section-heading"><p className="eyebrow">START HERE</p><h2>今晚，想从哪里开始？</h2></div>
        <div className="feature-grid">
          {features.map(({ title, description, icon: Icon, link }, index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <Link className="feature-link" to={link}>
                <span className="feature-index">0{index + 1}</span><Icon size={22} /><h3>{title}</h3><p>{description}</p><ArrowRight size={16} className="feature-arrow" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 home-section">
        <div className="inspiration-panel">
          <div className="inspiration-copy">
            <p className="eyebrow">TONIGHT'S POUR</p>
            <h2>清爽，但不寡淡。</h2>
            <p>金酒的草本香气、奎宁水细密的气泡，再挤一点青柠。简单到近乎克制，却足够让夜晚慢下来。</p>
            <div className="flavour-row"><span>草本</span><span>微苦</span><span>清爽</span></div>
            <Link to="/recipes/gin-tonic" className="text-link">查看 Gin &amp; Tonic <ArrowRight size={16} /></Link>
          </div>
          <div className="inspiration-image"><SafeImage src="/images/ingredients/gin.jpg" alt="金酒与调酒材料" className="w-full h-full object-cover" /></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 home-section home-records">
        <div className="section-heading"><p className="eyebrow">YOUR SHELF</p><h2>手边的风味</h2></div>
        <div className="records-layout">
          <div className="ingredient-gallery">{gallery.map((image) => <SafeImage key={image.src} {...image} className="gallery-image" />)}</div>
          <div className="record-summary">
            <p>调酒不是待完成的清单，是反复回到自己喜欢的味道。</p>
            <div className="stat-row"><Heart size={17} /><strong>{triedCount}</strong><span>款已尝试</span></div>
            <div className="stat-row"><Droplet size={17} /><strong>{records.length}</strong><span>杯已记录</span></div>
            <div className="stat-row"><Coffee size={17} /><strong>{notesCount}</strong><span>条笔记</span></div>
            <Link to="/archives" className="text-link">打开调酒档案 <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
