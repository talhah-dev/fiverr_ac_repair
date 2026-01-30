const footer = document.getElementById('footer')
footer.innerHTML = `
<section class="relative bg-[#01395E]">
  <div class="max-w-7xl mx-auto px-6 pt-10">
    <div class="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 backdrop-blur p-7 md:p-10">
      <div class="absolute -top-24 -right-24 w-[420px] h-[420px] bg-[#008DEB]/20 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-28 -left-28 w-[520px] h-[520px] bg-white/10 rounded-full blur-3xl"></div>

      <div class="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div class="max-w-2xl">
          <p class="text-white/70 text-sm tracking-wide">READY TO BOOK?</p>
          <h3 class="mt-2 text-2xl md:text-3xl font-semibold text-white">
            Get fast, reliable HVAC service with clear pricing.
          </h3>
          <p class="mt-3 text-white/70">
            Call now or request service online — we’ll confirm your appointment quickly.
          </p>
        </div>

        <div class="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
          <a href="tel:4142063049"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#008DEB] text-white font-semibold hover:bg-white hover:text-[#01395E] transition">
            <i class="fa-solid fa-phone"></i>
            Call (414) 206-3049
          </a>

          <a href="#contact"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white/10 border border-white/15 text-white font-semibold hover:bg-white hover:text-[#01395E] transition">
            <i class="fa-solid fa-calendar-check text-[#008DEB]"></i>
            Book Online
          </a>
        </div>
      </div>
    </div>
  </div>

  <footer class="relative max-w-7xl mx-auto px-6 pt-12 pb-10">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

      <div class="lg:col-span-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center">
            <i class="fa-solid fa-snowflake text-[#008DEB] text-xl"></i>
          </div>
          <div>
            <p class="text-white text-lg font-semibold leading-tight">HVAC Company</p>
            <p class="text-white/70 text-sm">Cooling • Heating • Comfort</p>
          </div>
        </div>

        <p class="mt-4 text-white/70 leading-relaxed">
          Professional HVAC service for repairs, installations, replacements, and tune-ups.
          Clean workmanship, clear communication, and service you can count on.
        </p>

        <div class="mt-6 space-y-3">
          <a href="tel:4142063049" class="flex items-center gap-3 text-white/80 hover:text-white transition">
            <span class="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center">
              <i class="fa-solid fa-phone text-[#008DEB]"></i>
            </span>
            <span class="font-semibold">(414) 206-3049</span>
          </a>

          <a href="mailto:info@yourcompany.com" class="flex items-center gap-3 text-white/80 hover:text-white transition">
            <span class="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center">
              <i class="fa-solid fa-envelope text-[#008DEB]"></i>
            </span>
            <span class="font-semibold">info@yourcompany.com</span>
          </a>

          <div class="flex items-center gap-3 text-white/80">
            <span class="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center">
              <i class="fa-solid fa-location-dot text-[#008DEB]"></i>
            </span>
            <span class="font-semibold">Add your city/area here</span>
          </div>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <a href="#" class="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-[#01395E] transition">
            <i class="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" class="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-[#01395E] transition">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" class="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-[#01395E] transition">
            <i class="fa-brands fa-youtube"></i>
          </a>
          <a href="#" class="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white hover:text-[#01395E] transition">
            <i class="fa-brands fa-google"></i>
          </a>
        </div>
      </div>

      <div class="lg:col-span-2">
        <p class="text-white font-semibold">Company</p>
        <ul class="mt-4 space-y-3 text-white/75">
          <li><a class="hover:text-white transition" href="index.html">Home</a></li>
          <li><a class="hover:text-white transition" href="about.html">About</a></li>
          <li><a class="hover:text-white transition" href="services.html">Services</a></li>
          <li><a class="hover:text-white transition" href="faq.html">FAQ</a></li>
          <li><a class="hover:text-white transition" href="contact.html">Contact</a></li>
        </ul>
      </div>

      <div class="lg:col-span-3">
        <p class="text-white font-semibold">HVAC Services</p>
        <ul class="mt-4 space-y-3 text-white/75">
          <li><a class="hover:text-white transition" href="ac-repair.html">AC Repair</a></li>
          <li><a class="hover:text-white transition" href="emergency-ac-repair.html">Emergency AC Repair</a></li>
          <li><a class="hover:text-white transition" href="ac-installation.html">AC Installation</a></li>
          <li><a class="hover:text-white transition" href="ac-replacement.html">AC Replacement</a></li>
          <li><a class="hover:text-white transition" href="ac-tune-ups.html">AC Tune-Ups</a></li>
        </ul>
      </div>

      <div class="lg:col-span-3">
        <p class="text-white font-semibold">Hours & Support</p>

        <div class="mt-4 rounded-3xl bg-white/10 border border-white/15 backdrop-blur p-6">
          <div class="flex items-start gap-3">
            <div class="w-11 h-11 rounded-2xl bg-[#008DEB]/20 flex items-center justify-center">
              <i class="fa-solid fa-clock text-[#008DEB]"></i>
            </div>
            <div>
              <p class="text-white font-semibold">Emergency Support</p>
              <p class="text-white/70 text-sm mt-1">Available 24/7</p>
            </div>
          </div>

          <div class="mt-5 flex items-start gap-3">
            <div class="w-11 h-11 rounded-2xl bg-[#008DEB]/20 flex items-center justify-center">
              <i class="fa-solid fa-calendar-days text-[#008DEB]"></i>
            </div>
            <div>
              <p class="text-white font-semibold">Appointments</p>
              <p class="text-white/70 text-sm mt-1">Same-day when available</p>
            </div>
          </div>

          <div class="mt-6">
            <a href="#contact"
              class="inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#008DEB] text-white font-semibold hover:bg-white hover:text-[#01395E] transition">
              <i class="fa-solid fa-paper-plane"></i>
              Request Service
            </a>
          </div>
        </div>

        <div class="mt-6 rounded-3xl bg-white/10 border border-white/15 backdrop-blur p-6">
          <p class="text-white font-semibold">Payment Options</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span class="px-3 py-2 rounded-2xl bg-white/10 border border-white/15 text-white/75 text-sm font-semibold">Visa</span>
            <span class="px-3 py-2 rounded-2xl bg-white/10 border border-white/15 text-white/75 text-sm font-semibold">Mastercard</span>
            <span class="px-3 py-2 rounded-2xl bg-white/10 border border-white/15 text-white/75 text-sm font-semibold">AmEx</span>
            <span class="px-3 py-2 rounded-2xl bg-white/10 border border-white/15 text-white/75 text-sm font-semibold">Discover</span>
          </div>
        </div>
      </div>

    </div>

    <div class="mt-12 pt-6 border-t border-white/15 flex text-center items-center justify-center">
      <p class="text-white/70 text-sm">
        © 2026 Your Company. All rights reserved.
      </p>
    </div>
  </footer>
</section>

`