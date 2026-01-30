const navbar = document.getElementById("navbar");

navbar.innerHTML = `
<nav class="fixed top-0 left-0 w-full z-50">
  <div class="bg-white/80 backdrop-blur border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-6">
      <div class="h-20 md:h-24 flex items-center justify-between">
        <a href="index.html" class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-[#01395E] flex items-center justify-center">
            <i class="fa-solid fa-snowflake text-[#008DEB] text-lg"></i>
          </div>
          <div class="leading-tight">
            <p class="text-[#01395E] font-semibold text-lg">Your Company</p>
            <p class="text-gray-500 text-sm">Heating • Cooling • Comfort</p>
          </div>
        </a>

        <div class="hidden lg:flex items-center gap-8">
          <a href="index.html" class="text-[#01395E] font-semibold hover:text-[#008DEB] transition">Home</a>
          <a href="about.html" class="text-[#01395E] font-semibold hover:text-[#008DEB] transition">About</a>

          <div class="relative group">
            <button class="flex items-center gap-2 text-[#01395E] font-semibold hover:text-[#008DEB] transition">
              Services
              <i class="fa-solid fa-chevron-down text-xs"></i>
            </button>

            <div
              class="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300">
              <div class="w-72 rounded-3xl bg-white border border-gray-200 shadow-xl p-3">
                <a href="services.html" class="flex items-center justify-between px-4 py-3 rounded-2xl hover:bg-gray-50 transition">
                  <span class="font-semibold text-[#01395E]">All Services</span>
                  <i class="fa-solid fa-arrow-right-long text-[#008DEB]"></i>
                </a>
                <div class="h-px bg-gray-200 my-2"></div>
                <a href="ac-repair.html" class="block px-4 py-3 rounded-2xl hover:bg-gray-50 transition text-gray-700 font-semibold">AC Repair</a>
                <a href="emergency-ac-repair.html" class="block px-4 py-3 rounded-2xl hover:bg-gray-50 transition text-gray-700 font-semibold">Emergency AC Repair</a>
                <a href="ac-installation.html" class="block px-4 py-3 rounded-2xl hover:bg-gray-50 transition text-gray-700 font-semibold">AC Installation</a>
                <a href="ac-replacement.html" class="block px-4 py-3 rounded-2xl hover:bg-gray-50 transition text-gray-700 font-semibold">AC Replacement</a>
                <a href="ac-tune-ups.html" class="block px-4 py-3 rounded-2xl hover:bg-gray-50 transition text-gray-700 font-semibold">AC Tune-Ups</a>
              </div>
            </div>
          </div>

          <a href="faq.html" class="text-[#01395E] font-semibold hover:text-[#008DEB] transition">FAQ</a>
          <a href="contact.html" class="text-[#01395E] font-semibold hover:text-[#008DEB] transition">Contact</a>
        </div>

        <div class="hidden lg:flex items-center gap-3">
          <a href="tel:4142063049"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gray-100 text-[#01395E] font-semibold hover:bg-[#01395E] hover:text-white transition">
            <i class="fa-solid fa-phone text-[#008DEB]"></i>
            (414) 206-3049
          </a>
          <a href="/contact.html"
            class="inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-[#008DEB] text-white font-semibold hover:bg-[#01395E] transition">
            <i class="fa-solid fa-calendar-check"></i>
            Book Now
          </a>
        </div>

        <button id="menuBtn"
          class="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#01395E] text-white">
          <i id="menuIcon" class="fa-solid fa-bars text-lg"></i>
        </button>
      </div>
    </div>
  </div>

  <div id="mobilePanel"
    class="lg:hidden w-full bg-white border-b border-gray-200 overflow-hidden max-h-0 transition-all duration-500 ease-in-out">
    <div class="max-w-7xl mx-auto px-6 py-6">
      <div class="grid grid-cols-1 gap-3">
        <a href="index.html" class="px-4 py-3 rounded-2xl bg-gray-50 text-[#01395E] font-semibold hover:bg-gray-100 transition">Home</a>
        <a href="about.html" class="px-4 py-3 rounded-2xl bg-gray-50 text-[#01395E] font-semibold hover:bg-gray-100 transition">About</a>
        <a href="services.html" class="px-4 py-3 rounded-2xl bg-gray-50 text-[#01395E] font-semibold hover:bg-gray-100 transition">Services</a>

        <div class="rounded-3xl border border-gray-200 overflow-hidden">
          <button id="servicesToggle"
            class="w-full flex items-center justify-between px-4 py-3 bg-white text-[#01395E] font-semibold">
            Service Pages
            <i id="servicesIcon" class="fa-solid fa-chevron-down text-sm text-[#008DEB] transition"></i>
          </button>

          <div id="servicesPanel" class="max-h-0 overflow-hidden transition-all duration-500 ease-in-out bg-gray-50">
            <div class="p-3 grid gap-2">
              <a href="ac-repair.html" class="px-4 py-3 rounded-2xl bg-white text-gray-700 font-semibold hover:bg-gray-100 transition">AC Repair</a>
              <a href="emergency-ac-repair.html" class="px-4 py-3 rounded-2xl bg-white text-gray-700 font-semibold hover:bg-gray-100 transition">Emergency AC Repair</a>
              <a href="ac-installation.html" class="px-4 py-3 rounded-2xl bg-white text-gray-700 font-semibold hover:bg-gray-100 transition">AC Installation</a>
              <a href="ac-replacement.html" class="px-4 py-3 rounded-2xl bg-white text-gray-700 font-semibold hover:bg-gray-100 transition">AC Replacement</a>
              <a href="ac-tune-ups.html" class="px-4 py-3 rounded-2xl bg-white text-gray-700 font-semibold hover:bg-gray-100 transition">AC Tune-Ups</a>
            </div>
          </div>
        </div>

        <a href="faq.html" class="px-4 py-3 rounded-2xl bg-gray-50 text-[#01395E] font-semibold hover:bg-gray-100 transition">FAQ</a>
        <a href="contact.html" class="px-4 py-3 rounded-2xl bg-gray-50 text-[#01395E] font-semibold hover:bg-gray-100 transition">Contact</a>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <a href="tel:4142063049"
            class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#01395E] text-white font-semibold hover:bg-[#008DEB] transition">
            <i class="fa-solid fa-phone"></i>
            Call Now
          </a>
          <a href="/contact.html"
            class="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#008DEB] text-white font-semibold hover:bg-[#01395E] transition">
            <i class="fa-solid fa-calendar-check"></i>
            Book Now
          </a>
        </div>
      </div>
    </div>
  </div>
</nav>
<div class="md:h-24 h-20"></div>
`;


const menuBtn = document.getElementById("menuBtn");
const mobilePanel = document.getElementById("mobilePanel");
const menuIcon = document.getElementById("menuIcon");

const servicesToggle = document.getElementById("servicesToggle");
const servicesPanel = document.getElementById("servicesPanel");
const servicesIcon = document.getElementById("servicesIcon");

const openPanel = (el, px) => (el.style.maxHeight = px + "px");
const closePanel = (el) => (el.style.maxHeight = "0px");

menuBtn.addEventListener("click", () => {
  const isOpen = mobilePanel.style.maxHeight && mobilePanel.style.maxHeight !== "0px";

  if (isOpen) {
    closePanel(mobilePanel);
    menuIcon.className = "fa-solid fa-bars text-lg";
    closePanel(servicesPanel);
    servicesIcon.style.transform = "rotate(0deg)";
  } else {
    openPanel(mobilePanel, mobilePanel.scrollHeight);
    menuIcon.className = "fa-solid fa-xmark text-lg";
  }
});

servicesToggle.addEventListener("click", () => {
  const isOpen = servicesPanel.style.maxHeight && servicesPanel.style.maxHeight !== "0px";

  if (isOpen) {
    closePanel(servicesPanel);
    servicesIcon.style.transform = "rotate(0deg)";
    openPanel(mobilePanel, mobilePanel.scrollHeight);
  } else {
    openPanel(servicesPanel, servicesPanel.scrollHeight);
    servicesIcon.style.transform = "rotate(180deg)";
    openPanel(mobilePanel, mobilePanel.scrollHeight + servicesPanel.scrollHeight);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    mobilePanel.style.maxHeight = "0px";
    servicesPanel.style.maxHeight = "0px";
    menuIcon.className = "fa-solid fa-bars text-lg";
    servicesIcon.style.transform = "rotate(0deg)";
  }
});