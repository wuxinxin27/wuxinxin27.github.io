// Site plugin: provides a one-click button in the 3D HUD corner bar to return
// to the 2D academic homepage without modifying engine/ files.
const ICON_2D_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
  <rect x="3" y="4" width="26" height="24" fill="#1d1d1f"/>
  <rect x="5" y="6" width="22" height="20" fill="#f1ece0"/>
  <rect x="5" y="6" width="22" height="5" fill="#2f5b46"/>
  <rect x="7" y="8" width="2" height="2" fill="#f2c94c"/>
  <rect x="11" y="8" width="2" height="2" fill="#ffffff"/>
  <rect x="8" y="14" width="7" height="2" fill="#34322e"/>
  <rect x="13" y="16" width="2" height="2" fill="#34322e"/>
  <rect x="8" y="18" width="7" height="2" fill="#34322e"/>
  <rect x="8" y="20" width="2" height="2" fill="#34322e"/>
  <rect x="8" y="22" width="7" height="2" fill="#34322e"/>
  <rect x="17" y="14" width="5" height="2" fill="#054095"/>
  <rect x="17" y="16" width="2" height="6" fill="#054095"/>
  <rect x="22" y="16" width="2" height="6" fill="#054095"/>
  <rect x="17" y="22" width="5" height="2" fill="#054095"/>
</svg>`;

const STYLE = `
#corner button[data-plugin="switch-2d"] {
  width: auto;
  min-width: 44px;
  padding: 0 12px 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  background: #2f5b46;
  color: #ffffff;
  font: 600 14px/1 var(--text);
  text-shadow: 2px 2px 0 rgba(0, 0, 0, .35);
}
#corner button[data-plugin="switch-2d"]:hover {
  background: #3b7157;
}
#corner button[data-plugin="switch-2d"] span {
  width: 26px;
  height: 26px;
  flex: none;
}
#corner button[data-plugin="switch-2d"] .hc-2d-text {
  white-space: nowrap;
  letter-spacing: .2px;
}
@media (max-width: 720px), (max-height: 520px) {
  #corner button[data-plugin="switch-2d"] {
    width: 40px;
    min-width: 40px;
    padding: 0;
  }
  #corner button[data-plugin="switch-2d"] span {
    width: 26px;
    height: 26px;
  }
  #corner button[data-plugin="switch-2d"] .hc-2d-text {
    display: none;
  }
}
`;

export default {
  setup(host) {
    host.ui.addStyle(STYLE);
    const labelText = () => host.t('返回 2D 主页', '2D Homepage');
    const shortText = () => host.t('2D 主页', '2D Page');

    const btn = host.ui.addCornerButton({
      id: 'back-2d',
      icon: ICON_2D_SVG,
      label: { zh: '返回 2D 主页', en: 'Switch to 2D Homepage' },
      title: { zh: '返回 2D 学术主页', en: 'Switch back to 2D Homepage' },
      onClick() {
        host.sound.play('click');
        const target = new URL('../', location.href).href;
        if (window.top && window.top !== window.self) {
          window.top.location.href = target;
        } else {
          location.href = target;
        }
      },
    });

    const textEl = document.createElement('b');
    textEl.className = 'hc-2d-text';
    textEl.textContent = shortText();
    btn.el.append(textEl);

    host.events.on('lang', () => {
      textEl.textContent = shortText();
      btn.el.setAttribute('aria-label', labelText());
    });
  },
};
