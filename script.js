const planButtons = document.querySelectorAll(".select-plan");
const planSelect = document.querySelector('select[name="plan"]');
const bookingForm = document.querySelector(".booking-form");
const message = document.querySelector(".form-message");

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    planSelect.value = button.dataset.plan;
    document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
    message.textContent = `已选择：${button.dataset.plan}`;
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get("name");
  const pet = data.get("pet");
  const plan = data.get("plan");
  const time = data.get("time");
  const followUpTime = data.get("followUpTime");
  const note = data.get("note").trim();
  const noteText = note ? `备注：${note}。` : "";

  message.textContent = `${name}，已生成 ${pet} 的“${plan}”预约摘要，期望到店时间：${time}，回访时间：${followUpTime}。${noteText}`;
});
