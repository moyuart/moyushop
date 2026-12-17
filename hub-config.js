/* ============================================================
   墨鱼铺子 · 聚合入口渠道配置（一步到位版）
   ------------------------------------------------------------
   用途：聚合页 hub.html 每次打开都会带时间戳加载本文件，
         所以以后「换平台 / 挪顺序 / 改名字」只改这里即可，
         聚合页 URL 与二维码都不用动，且实时生效、无缓存问题。

   字段说明：
     ch       渠道代码（进店链接 ?ch=xxx，也是水印来源的 key）
     name     完整平台名（用于「来自 · XX专区」）
     short    图标里的短文字
     color    图标背景色
     textColor 可选，图标文字色（默认白字；浅底需自定义）
     cls      可选，额外样式类（如小红书字号偏小用 ic-xhs）

   注意：新增 ch 代码时，务必同步在 app.js 的 CH_NAME 里加映射，
         否则该渠道进店生成的咨询图不会显示「来源：XX」水印。
   ============================================================ */
window.MOYU_HUB_CHANNELS = [
  { ch:'xhs',  name:'小红书', short:'小红书', color:'#FF2442', cls:'ic-xhs' },
  { ch:'wb',   name:'微博',   short:'微博',   color:'#E6162D' },
  { ch:'bili', name:'B站',    short:'B站',    color:'#FB7299' },
  { ch:'xy',   name:'闲鱼',   short:'闲鱼',   color:'#FFC300', textColor:'#7a5a00' },
  { ch:'dy',   name:'抖音',   short:'抖音',   color:'#161823' },
  { ch:'sph',  name:'微信视频号', short:'视频号', color:'#07C160', cls:'ic-xhs' },
  { ch:'qq',   name:'QQ',     short:'QQ',     color:'#12B7F5' },
  { ch:'tb',   name:'贴吧',   short:'贴吧',   color:'#3385FF' },
  { ch:'db',   name:'豆瓣',   short:'豆瓣',   color:'#2E963F' }
];
