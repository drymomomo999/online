import gold1 from './assets/gold-1.jpg';
import bells1 from './assets/bells-1.jpg';
import lacquer1 from './assets/hero-main.jpg';
import confucius1 from './assets/confucius-1.jpg';

export const artifactsData = [
  {
    id: 'gold-coins',
    name: '马蹄金与麟趾金',
    shortDesc: '西汉皇权的象征，数量居汉墓考古之首。',
    images: [gold1, gold1, gold1],
    function: '赏赐与收藏',
    significance: '马蹄金与麟趾金是汉武帝太始二年（公元前95年）下令铸造的。海昏侯墓出土的金器总数达478件，总重量超过120公斤，是目前中国汉墓考古发现金器数量最多、种类最全的。',
    details: `马蹄金和麟趾金并非当时流通的货币，而是皇帝专门赏赐给诸侯王的。
    其形状模仿“天马”的蹄印和“瑞兽”麒麟的足迹。底部分别刻有“上”、“中”、“下”字样，
    代表了不同的含义（一说为铸造地，一说为品质等级）。
    这些金器中空，口沿部装饰有精美的花丝工艺，顶部往往嵌有精美的琉璃或玉石。`
  },
  {
    id: 'bells',
    name: '编钟与编磬',
    shortDesc: '大汉礼乐制度的缩影，展现诸侯级别的乐悬制度。',
    images: [bells1, bells1, bells1],
    function: '祭祀与礼乐',
    significance: '海昏侯墓出土了两套编钟（共24件）和一套编磬（14件），构成了完整的诸侯级“轩悬”之制。',
    details: `这套乐器出土于北藏椁的乐器库中。其中编钟分为14件钮钟和10件甬钟。
    令人惊叹的是，这些跨越两千年的编钟在出土后经过清理，依然音律准确，甚至可以演奏现代乐曲。
    这不仅体现了西汉时期高超的青铜铸造技术，也证明了汉代对周礼中“礼乐制度”的继承与发展。`
  },
  {
    id: 'lacquerware',
    name: '海昏侯漆器',
    shortDesc: '西汉漆艺的巅峰之作，种类繁多，工艺精湛。',
    images: [lacquer1, lacquer1, lacquer1],
    function: '日常生活用品',
    significance: '海昏侯墓共出土漆木器3000余件，其中保存完好的有1100余件，是目前汉墓中出土漆器数量最多的一处。',
    details: `漆器的种类涵盖了饮食、起居、娱乐等方方面面。纹饰精美，色彩以红黑为主，
    运用了漆绘、锥画、描金等多种工艺。最为特殊的是“孔子衣镜”，它集屏风、铜镜和圣贤画像于一体，
    不仅具有实用价值，更体现了墓主人刘贺的文化追求和道德修养。`
  },
  {
    id: 'confucius-screen',
    name: '孔子屏风 (镜屏)',
    shortDesc: '目前发现最早的孔子画像，历史文化价值极高。',
    images: [confucius1, confucius1, confucius1],
    function: '教化与修身',
    significance: '这是目前已知最早的孔子画像载体，上面不仅有孔子及其弟子的画像，还记述了他们的生平传记。',
    details: `经过专家复原，这件文物实际上是一面集屏风和衣镜为一体的“镜屏”。
    刘贺将其置于床榻前，既可“正衣冠”，又可随时瞻仰圣贤。
    屏风上的文字许多抄录自《史记》，是目前能看到的最早的《史记》实物资料。
    这说明在西汉时期，儒家思想已经深刻影响了皇室和贵族阶层。`
  }
];
