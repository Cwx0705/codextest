"use client";

import { useState } from "react";

const plans = [
  {
    title: "小型犬基础洗护",
    price: "¥88 起",
    items: ["香波浴、吹干、梳理", "剪甲、脚底毛、耳眼清洁", "约 60 分钟"],
  },
  {
    title: "中大型犬深度洗护",
    price: "¥168 起",
    items: ["深层清洁、护毛素护理", "开结梳理、除浮毛", "约 90 分钟"],
    featured: true,
  },
  {
    title: "猫咪温和洗护",
    price: "¥198 起",
    items: ["低刺激清洁、安抚式吹干", "剪甲、耳眼护理", "约 90 分钟"],
  },
];

export default function PlanBooking() {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [message, setMessage] = useState("");

  function choosePlan(plan) {
    setSelectedPlan(plan);
    setMessage(`已选择：${plan}`);
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const pet = data.get("pet");
    const plan = data.get("plan");
    const time = data.get("time");
    const followUpTime = data.get("followUpTime");
    const note = data.get("note")?.toString().trim();
    const noteText = note ? `备注：${note}。` : "";

    setMessage(
      `${name}，已生成 ${pet} 的“${plan}”预约摘要，期望到店时间：${time}，回访时间：${followUpTime}。${noteText}`
    );
  }

  return (
    <>
      <section className="section plans" id="plans">
        <div className="section-head">
          <h2>洗护套餐</h2>
          <p>价格可直接展示给顾客，按门店实际情况替换即可。</p>
        </div>
        <div className="plan-grid">
          {plans.map((plan) => (
            <article
              className={`plan-card${plan.featured ? " featured" : ""}`}
              key={plan.title}
            >
              <h3>{plan.title}</h3>
              <p className="price">{plan.price}</p>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                className="select-plan"
                type="button"
                onClick={() => choosePlan(plan.title)}
              >
                选这个
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="section booking" id="booking">
        <div className="booking-info">
          <h2>预约一次轻松洗护</h2>
          <p>
            填好信息后页面会本地显示预约摘要，不会真的发送。接入门店微信、电话或表单系统后即可上线使用。
          </p>
          <div className="contact-list">
            <p>
              <strong>地址</strong> 上海市静安区示例路 88 号
            </p>
            <p>
              <strong>电话</strong> 021-8888 6611
            </p>
            <p>
              <strong>营业</strong> 周一至周日 10:00 - 20:30
            </p>
          </div>
        </div>
        <form className="booking-form" aria-label="预约表单" onSubmit={handleSubmit}>
          <label>
            主人称呼
            <input type="text" name="name" placeholder="例如：陈女士" required />
          </label>
          <label>
            宠物信息
            <input type="text" name="pet" placeholder="例如：比熊 / 5kg" required />
          </label>
          <label>
            想预约的套餐
            <select
              name="plan"
              value={selectedPlan}
              onChange={(event) => setSelectedPlan(event.target.value)}
              required
            >
              <option value="">请选择</option>
              <option>小型犬基础洗护</option>
              <option>中大型犬深度洗护</option>
              <option>猫咪温和洗护</option>
              <option>先到店评估</option>
            </select>
          </label>
          <label>
            期望到店时间
            <input type="text" name="time" placeholder="例如：今天 15:30 / 周六上午" required />
          </label>
          <label>
            回访时间
            <input
              type="text"
              name="followUpTime"
              placeholder="例如：明天 10:00 / 下周一下午"
              required
            />
          </label>
          <label>
            备注
            <textarea
              name="note"
              rows={3}
              placeholder="例如：怕吹风 / 皮肤敏感 / 到店前电话联系"
            />
          </label>
          <button className="btn primary form-submit" type="submit">
            生成预约摘要
          </button>
          <p className="form-message" role="status" aria-live="polite">
            {message}
          </p>
        </form>
      </section>
    </>
  );
}
