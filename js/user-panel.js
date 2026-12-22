const icon = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;

const pages = {
  orders: { name: "سفارش‌ها", title: "سفارش‌های من", icon: "M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2",
    tabs: ["همه سفارش‌ها", "در حال پردازش", "تحویل شده", "مرجوعی", "لغو شده"],
    empty: "شما سفارشی ثبت نکرده‌اید." },
  likes: { name: "علاقه‌مندی‌ها", title: "علاقه‌مندی‌ها", icon: "M12 20C-5 9 6-1 12 7c6-8 17 2 0 13z",
    tabs: ["علاقه‌مندی‌ها", "لیست‌های عمومی"],
    empty: "لیست علاقه‌مندی‌های شما خالی است." },
  comments: { name: "دیدگاه‌ها", title: "دیدگاه‌های من", icon: "M3 4h18v13h-6l-3 3-3-3H3z",
    tabs: ["منتظر دیدگاه", "دیدگاه‌های من"],
    empty: "هنوز هیچ نظری ندارید." },
  address: { name: "آدرس‌ها", title: "آدرس‌ها", icon: "M12 22C3 13 4 2 12 2s9 11 0 20zM12 7a3 3 0 1 0 .1 0",
    tabs: [], empty: "" },
  gift: { name: "کارت هدیه", title: "کارت هدیه", icon: "M3 9h18v12H3zM12 9v12M12 9C5 8 7 1 12 9c5-8 7-1 0 0",
    tabs: ["همه کارت‌ها", "کارت‌های فعال", "کارت‌های غیرفعال"],
    empty: "هنوز کارت هدیه‌ای ثبت نکرده‌اید." },
  info: { name: "اطلاعات من", title: "اطلاعات من", icon: "M12 3a4 4 0 1 0 .1 0M4 21c0-10 16-10 16 0z" }
};

// اطلاعات حساب؛ خالی‌ها را خودت در صفحه پر کن
const user = {
  "نام کامل": "محمد مهدی شرفی", "کد ملی": "", "جنسیت": "",
  "شماره موبایل": "۰۹۰۲۷۳۱۵۹۲۸", "ایمیل": "", "تاریخ تولد": "",
  "رمز عبور": "", "شماره شبا": ""
};

const menu = document.querySelector("#menu");
const page = document.querySelector("#page");

function show(key) {
  const p = pages[key];
  menu.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.go === key));

  if (key === "info") return showInfo();
  if (key === "address") { page.innerHTML = `<h1>${p.title}</h1>`; return; }

  page.innerHTML = `
    <h1>${p.title}</h1>
    <div class="tabs">${p.tabs.map((t, i) => `<button class="${i ? "" : "active"}">${t}</button>`).join("")}</div>
    <div class="empty">
      ${icon(p.icon)}
      <p id="msg">${p.empty}</p>
      ${key === "gift" ? '<button class="dark" id="addGift">ثبت کارت هدیه</button>' : ""}
    </div>`;

  const tabs = page.querySelectorAll(".tabs button");
  tabs.forEach((tab, i) => tab.onclick = () => {
    tabs.forEach(t => t.classList.toggle("active", t === tab));
    page.querySelector("#msg").textContent = i ? `موردی در «${tab.textContent}» وجود ندارد.` : p.empty;
  });

  const add = page.querySelector("#addGift");
  if (add) add.onclick = () => {
    const code = prompt("کد کارت هدیه را وارد کنید:");
    if (code) page.querySelector("#msg").textContent = `کارت ${code} ثبت شد.`;
  };
}

function showInfo() {
  page.innerHTML = `
    <div class="card">
      <h1>اطلاعات من</h1>
      <div class="grid">
        ${Object.keys(user).map(k => `<label>${k}<input data-key="${k}" type="${k === "رمز عبور" ? "password" : "text"}"></label>`).join("")}
      </div>
      <button class="dark" id="save">ذخیره</button>
      <p id="saved"></p>
    </div>`;

  const inputs = page.querySelectorAll("input");
  inputs.forEach(i => i.value = user[i.dataset.key]);
  page.querySelector("#save").onclick = () => {
    inputs.forEach(i => user[i.dataset.key] = i.value);
    page.querySelector("#saved").textContent = "ذخیره شد .";
  };
}

menu.innerHTML = Object.entries(pages)
  .map(([key, p]) => `<button data-go="${key}">${icon(p.icon)}${p.name}</button>`).join("");

document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => show(b.dataset.go));

let balance = 0;
document.querySelector("#charge").onclick = () => {
  balance += 50000;
  document.querySelector("#balance").textContent = `${balance.toLocaleString("fa-IR")} تومان`;
};

show("orders");