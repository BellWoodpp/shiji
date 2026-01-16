const navItems = [
  { label: "目录", hasAdd: true },
  { label: "人物" },
  { label: "世家" },
  { label: "列传" },
  { label: "地理" },
  { label: "志书" },
  { label: "年表", hasAdd: true },
  { label: "校勘" },
  { label: "检索" },
];

export default function AsidePage() {
  return (
    <aside className="sidebar">
      <div className="logo-card">
        <div className="logo-title">史记</div>
        <div className="logo-title">资料库</div>
        <div className="logo-subtitle">Shiji Codex</div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-heading">目录导航</div>
        <div className="nav-group">
          {navItems.map((item) => (
            <div className="nav-item" key={item.label}>
              <span>{item.label}</span>
              {item.hasAdd ? <span className="plus">+</span> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-heading">外部链接</div>
        <div className="link-group">
          <div className="link-pill">数字人文</div>
          <div className="link-pill">图书馆</div>
          <div className="link-pill">研究笔记</div>
        </div>
      </div>
    </aside>
  );
}
