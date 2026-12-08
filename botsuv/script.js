const root = document.documentElement;
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(event) {
  root.dataset.theme = event.matches ? "dark" : "light";
}

applyTheme(prefersDark);
prefersDark.addEventListener("change", applyTheme);

document.querySelectorAll(".js-print").forEach((button) => {
  button.addEventListener("click", () => window.print());
});

const tabs = [...document.querySelectorAll(".role-tab")];
const panels = [...document.querySelectorAll(".role-panel")];

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const role = tab.dataset.role;

    tabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.panel === role;
      panel.hidden = !isActive;
      panel.classList.toggle("is-active", isActive);

      if (isActive) {
        panel.classList.remove("is-entering");
        requestAnimationFrame(() => panel.classList.add("is-entering"));
      }
    });
  });
});

const calculatorInputs = {
  orders: document.querySelector('[data-input="orders"]'),
  minutes: document.querySelector('[data-input="minutes"]'),
  repeat: document.querySelector('[data-input="repeat"]'),
  days: document.querySelector('[data-input="days"]'),
};

const integerFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const decimalFormatter = new Intl.NumberFormat("ru-RU", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function updateCalculator() {
  const orders = Number(calculatorInputs.orders.value);
  const minutes = Number(calculatorInputs.minutes.value);
  const repeatShare = Number(calculatorInputs.repeat.value) / 100;
  const workingDays = Number(calculatorInputs.days.value);
  const monthlyHours = (orders * minutes * repeatShare * workingDays) / 60;
  const workingDayEquivalent = monthlyHours / 8;
  const yearlyHours = monthlyHours * 12;

  document.querySelector('[data-output="orders"]').textContent = orders;
  document.querySelector('[data-output="minutes"]').textContent = minutes;
  document.querySelector('[data-output="repeat"]').textContent = `${Math.round(repeatShare * 100)}%`;
  document.querySelector('[data-output="days"]').textContent = workingDays;
  document.querySelector('[data-result="hours"]').textContent = integerFormatter.format(monthlyHours);
  document.querySelector('[data-result="days"]').textContent = decimalFormatter.format(workingDayEquivalent);
  document.querySelector('[data-result="year"]').textContent = integerFormatter.format(yearlyHours);
}

Object.values(calculatorInputs).forEach((input) => input.addEventListener("input", updateCalculator));
updateCalculator();

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const progressBar = document.querySelector(".scroll-progress span");

function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
