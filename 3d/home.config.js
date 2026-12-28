export default {
  name: 'Ruixin Wu',
  // Optional 64x64 classic-arm Minecraft skin PNG (<= 18000 bytes). Leave empty for default skin.
  skin: '',
  languages: ['zh', 'en'],
  weather: {
    city: '深圳',
    cityEn: 'Shenzhen',
    latitude: 22.5431,
    longitude: 114.0579,
    timezone: 'Asia/Shanghai',
  },
  start: { weather: 'clear', time: 'day' },
  dock: ['blog', 'works', 'about', 'mailbox', 'phone'],
  mailbox: { endpoint: '', email: '22325053@zju.edu.cn', turnstileSitekey: '' },
  plugins: ['switch-2d'],
  badge: true,
};
