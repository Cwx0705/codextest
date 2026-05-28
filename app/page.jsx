import PlanBooking from "./plan-booking";

const services = [
  {
    icon: "bath",
    title: "基础香波浴",
    text: "清洁、护毛、吹干、脚底毛修整，适合日常养护。",
  },
  {
    icon: "scissors",
    title: "精修美容",
    text: "脸型、圆脚、腹底、尾部造型，保留宠物原本可爱感。",
  },
  {
    icon: "sparkles",
    title: "皮毛护理",
    text: "干燥、打结、换毛期专用护理，减少静电和毛躁。",
  },
  {
    icon: "paw",
    title: "耳眼口爪",
    text: "耳道清洁、眼周护理、剪甲磨甲、口腔清新。",
  },
];

const steps = [
  {
    number: "01",
    title: "洗前沟通",
    text: "确认宠物性格、皮肤状态、毛结和特殊禁忌。",
  },
  {
    number: "02",
    title: "分区洗护",
    text: "先梳后洗，耳眼口爪独立护理，工具用后消毒。",
  },
  {
    number: "03",
    title: "吹干精修",
    text: "低噪吹干，按套餐完成圆脚、腹底和局部修剪。",
  },
  {
    number: "04",
    title: "交付反馈",
    text: "说明护理情况，提醒居家清洁和下次洗护时间。",
  },
];

function ServiceIcon({ name }) {
  if (name === "bath") {
    return (
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="M6 12v3a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5v-3" />
        <path d="M8 12V8a4 4 0 0 1 8 0v4" />
        <path d="M9 5.5 7.8 4.2" />
        <path d="M15 5.5l1.2-1.3" />
        <path d="M10 20v2" />
        <path d="M14 20v2" />
      </svg>
    );
  }

  if (name === "scissors") {
    return (
      <svg viewBox="0 0 24 24">
        <circle cx="6" cy="7" r="3" />
        <circle cx="6" cy="17" r="3" />
        <path d="M8.5 8.5 20 20" />
        <path d="M8.5 15.5 20 4" />
      </svg>
    );
  }

  if (name === "sparkles") {
    return (
      <svg viewBox="0 0 24 24">
        <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
        <path d="m18 14 .9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14Z" />
        <path d="m5 13 .7 1.6L7 15l-1.3.4L5 17l-.7-1.6L3 15l1.3-.4L5 13Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24">
      <circle cx="5.5" cy="9" r="2.2" />
      <circle cx="10" cy="5.5" r="2.2" />
      <circle cx="14" cy="5.5" r="2.2" />
      <circle cx="18.5" cy="9" r="2.2" />
      <path d="M8.2 15.2c.8-2 2.1-3.2 3.8-3.2s3 1.2 3.8 3.2c.6 1.5 2.4 2.2 2.4 4 0 1.4-1.1 2.3-2.7 2.3-1.2 0-2.1-.5-3.5-.5s-2.3.5-3.5.5c-1.6 0-2.7-.9-2.7-2.3 0-1.8 1.8-2.5 2.4-4Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header" aria-label="主导航">
        <a className="brand" href="#top" aria-label="泡泡猫爪宠物洗护首页">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M6.5 10.5c-1.5 0-2.7-1.4-2.7-3.1s1.2-3.1 2.7-3.1 2.7 1.4 2.7 3.1-1.2 3.1-2.7 3.1Zm11 0c-1.5 0-2.7-1.4-2.7-3.1s1.2-3.1 2.7-3.1 2.7 1.4 2.7 3.1-1.2 3.1-2.7 3.1ZM8.7 19.7c-2.1 0-3.8-1.2-3.8-3 0-1.1.6-2 1.7-2.6.7-.4 1.2-.9 1.7-1.6.9-1.2 2.1-2 3.7-2s2.8.8 3.7 2c.5.7 1 1.2 1.7 1.6 1.1.6 1.7 1.5 1.7 2.6 0 1.8-1.7 3-3.8 3H8.7Z" />
            </svg>
          </span>
          泡泡猫爪
        </a>
        <nav className="nav-links" aria-label="页面导航">
          <a href="#services">服务</a>
          <a href="#plans">套餐</a>
          <a href="#process">流程</a>
          <a href="#booking">预约</a>
        </nav>
        <a className="header-cta" href="#booking">
          立即预约
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-art" src="/assets/hero-grooming.svg" alt="" />
          <div className="hero-copy">
            <h1 id="hero-title">
              <span>宠物洗护到店</span>
              <span>预约</span>
            </h1>
            <p>
              温和清洁、基础美容、皮毛护理一次搞定。透明套餐、独立消毒、洗前先沟通，让毛孩子舒服变干净。
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#booking">
                预约今日洗护
              </a>
              <a className="btn ghost" href="#plans">
                查看套餐
              </a>
            </div>
          </div>
          <div className="hero-note" aria-label="营业信息">
            <strong>今日可约</strong>
            <span>10:00 - 20:30</span>
          </div>
        </section>

        <section className="quick-strip" aria-label="服务承诺">
          <div>
            <strong>1宠1消毒</strong>
            <span>浴缸、工具、毛巾分区处理</span>
          </div>
          <div>
            <strong>先评估后洗护</strong>
            <span>皮肤、毛结、耳眼情况先确认</span>
          </div>
          <div>
            <strong>洗护可视</strong>
            <span>开放窗口，进度随时可问</span>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-head">
            <h2>常用洗护服务</h2>
            <p>按体型、毛量和皮肤状态匹配产品，不硬推不加价。</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <span className="icon" aria-hidden="true">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <PlanBooking />

        <section className="section process" id="process">
          <div className="section-head">
            <h2>到店流程</h2>
            <p>让主人知道每一步发生什么，减少等待时的焦虑。</p>
          </div>
          <div className="timeline">
            {steps.map((step) => (
              <div className="step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section proof">
          <div className="quote">
            <p>“我家狗胆子小，店员会先陪它适应环境。洗完毛很蓬，脚底也修得干净。”</p>
            <span>附近住户 李女士</span>
          </div>
          <div className="stats" aria-label="门店数据">
            <div>
              <strong>4.9</strong>
              <span>顾客评分</span>
            </div>
            <div>
              <strong>30+</strong>
              <span>洗护项目</span>
            </div>
            <div>
              <strong>6年</strong>
              <span>宠物护理经验</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>泡泡猫爪宠物洗护</span>
        <a href="#top">回到顶部</a>
      </footer>
    </>
  );
}
