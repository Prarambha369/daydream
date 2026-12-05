<script lang="ts">
// No dynamic logic needed for this static sponsorship table
const pageTitle = 'Sponsor Daydream Butwal: Tiers and Perks | Butwal Hacks';
const pageDescription =
  'Sponsorship tiers for Daydream Butwal, a free game jam for high schoolers held October 10–12, 2025 at Arambha Resort in Butwal, Nepal, with perks for each tier.';
const pageUrl = 'https://daydream.butwalhacks.com/sponsor-us';
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <link rel="canonical" href={pageUrl} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={pageUrl} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
</svelte:head>

<section class="relative max-w-5xl mx-auto py-20 px-4">
  <!-- Decorative background elements -->
  <div class="absolute inset-0 -z-10 bg-gradient-to-b from-[#CCF4FD] via-[#FCEFC5] to-white"></div>
  <img src="/clouds-top-left.png" alt="cloud" class="hidden md:block absolute top-0 left-0 w-40 opacity-80" />
  <img src="/clouds-top-right.png" alt="cloud" class="hidden md:block absolute top-2 right-4 w-48 opacity-70" />
  <img src="/clouds-pink-left.png" alt="cloud" class="hidden md:block absolute bottom-10 left-0 w-52 opacity-70" />
  <img src="/clouds-pink-right.png" alt="cloud" class="hidden md:block absolute bottom-0 right-0 w-56 opacity-70" />

  <div class="relative bg-[#f0f9ff] border-[8px] border-b-[14px] border-[#888896] rounded-xl shadow-xl overflow-hidden">
    <div class="w-full bg-[url('/billboard-bg-texture.png')] bg-contain bg-repeat py-10 relative" style="border-bottom: 8px solid #B4B4C5;">
      <h1 class="text-5xl font-serif text-[#F0F0FF] text-center tracking-wide drop-shadow">Sponsor Us</h1>
      <div class="absolute top-0 left-0 w-full h-full bg-[url('brushstroking.png')] bg-size-[100vw_100vh] bg-repeat mix-blend-overlay opacity-60 pointer-events-none"></div>
    </div>

    <div class="relative bg-gradient-to-b from-[#CCF4FD] to-[#AECDF6] px-6 sm:px-10 pb-16 pt-10">
      <div class="absolute top-0 left-0 w-full h-full bg-[url('brushstroking.png')] bg-size-[100vw_100vh] bg-repeat mix-blend-overlay opacity-40 pointer-events-none"></div>
      <p class="mb-6 text-lg text-center max-w-3xl mx-auto text-[#335969] font-medium">Daydream Butwal took place on October 10–12, 2025. Below are the sponsorship tiers and perks that were offered to its partners.</p>

      <div class="mb-10 max-w-3xl mx-auto bg-white/70 backdrop-blur rounded-xl border border-[#ffffff]/60 shadow p-6 space-y-4 text-[#335969]">
        <p class="text-base leading-relaxed">
          Thank you to everyone who supported Daydream Butwal! The packages below show how sponsorship worked for this event. If you would like to support a future Butwal Hacks event, get in touch and we can discuss what fits.
        </p>
        <p class="text-sm leading-relaxed bg-gradient-to-r from-[#FCEFC5] via-[#FFD6E8] to-[#CCF4FD] px-4 py-3 rounded-lg font-medium shadow-inner">
          Since we’re a 501(c)(3) nonprofit fiscally sponsored by The Hack Foundation (EIN: 81-2908499), your contributions may be fully tax-deductible.
        </p>
      </div>

      <div class="mb-10 max-w-3xl mx-auto bg-white/70 backdrop-blur rounded-xl border border-[#ffffff]/60 shadow p-6 space-y-4 text-[#335969]">
        <h2 class="text-2xl font-serif">About Daydream Butwal</h2>
        <p class="text-base leading-relaxed">
          Daydream Butwal was a game jam for high schoolers, organized by Butwal Hacks as part of Daydream, Hack Club’s game jam held in cities around the world. It took place on October 10–12, 2025 at Arambha Resort in Butwal, Nepal. Teens of every skill level teamed up, joined workshops, and built games that they published on itch.io for everyone to play. Entry was free for participants, with food, swag and workshops included.
        </p>
        <p class="text-base leading-relaxed">
          Sponsors are what made a free event like this possible, covering things like food, merch and prizes and helping students who had never written a line of code ship their first game. The tiers below are the packages that were offered to Daydream Butwal sponsors.
        </p>
      </div>

      <div class="overflow-x-auto rounded-xl shadow-lg ring-1 ring-[#ffffff]/40 backdrop-blur">
        <table class="min-w-full rounded-xl overflow-hidden text-xs sm:text-sm">
          <thead class="bg-gradient-to-r from-[#FCEFC5] via-[#FFD6E8] to-[#CCF4FD] text-[#335969] uppercase tracking-wide">
            <tr class="divide-x divide-white/40">
              <th class="py-4 px-4 text-left sticky left-0 bg-gradient-to-r from-[#FCEFC5] via-[#FFD6E8] to-[#CCF4FD]">Tier</th>
              <th class="py-4 px-3 text-center">Contribution</th>
              <th class="py-4 px-3 text-center">Send Swag</th>
              <th class="py-4 px-3 text-center">Logo on Website</th>
              <th class="py-4 px-3 text-center">Educational Workshop</th>
              <th class="py-4 px-3 text-center">Send Mentors</th>
              <th class="py-4 px-3 text-center">Logo on Promotional Material</th>
              <th class="py-4 px-3 text-center">Opening Ceremony Shoutout</th>
              <th class="py-4 px-3 text-center">Opening Speech</th>
              <th class="py-4 px-3 text-center">Branded Event Merch</th>
              <th class="py-4 px-3 text-center">Titled Mention (Site & Promos)</th>
            </tr>
          </thead>
          <tbody class="bg-white/70 divide-y divide-[#d1e3ee]/60">
            <!-- Assumed perk mapping; adjust as needed -->
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/80 backdrop-blur">Title Sponsor</th>
              <td class="text-center font-medium">60k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/70 backdrop-blur">Platinum Sponsor</th>
              <td class="text-center font-medium">40k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/60 backdrop-blur">Gold Sponsor</th>
              <td class="text-center font-medium">30k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/50 backdrop-blur">Silver Sponsor</th>
              <td class="text-center font-medium">20k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/40 backdrop-blur">Bronze Sponsor</th>
              <td class="text-center font-medium">10k</td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/30 backdrop-blur">Supporting Partner</th>
              <td class="text-center font-medium">15k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/30 backdrop-blur">Food & Refreshment Partner</th>
              <td class="text-center font-medium">15k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/30 backdrop-blur">IT Community Partner</th>
              <td class="text-center font-medium">15k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/30 backdrop-blur">ISP Partner</th>
              <td class="text-center font-medium">15k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
            <tr class="hover:bg-white/90 transition-colors">
              <th scope="row" class="py-3 px-4 font-semibold text-[#335969] text-left sticky left-0 bg-white/30 backdrop-blur">Wallet Partner</th>
              <td class="text-center font-medium">15k</td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center">✕</td>
              <td class="text-center">✕</td>
              <td class="text-center"></td>
              <td class="text-center"></td>
              <td class="text-center"></td>
            </tr>
          </tbody>
        </table>
      </div>


      <div class="mt-10 max-w-3xl mx-auto bg-white/70 backdrop-blur rounded-xl border border-[#ffffff]/60 shadow p-6 space-y-4 text-[#335969]">
        <h2 class="text-2xl font-serif">What each tier includes</h2>
        <p class="text-base leading-relaxed">The same perks as the table above, tier by tier, as offered for Daydream Butwal:</p>
        <ul class="list-disc pl-6 space-y-2 text-base leading-relaxed">
          <li><strong>Title Sponsor (60k):</strong> every perk on the list: send swag, your logo on the website and promotional material, an educational workshop, mentors, an opening ceremony shoutout, an opening speech, branded event merch, and a titled mention on the site and in promotions.</li>
          <li><strong>Platinum Sponsor (40k):</strong> everything in the Title tier except the opening speech.</li>
          <li><strong>Gold Sponsor (30k):</strong> send swag, logo on the website and promotional material, an educational workshop, mentors, and an opening ceremony shoutout.</li>
          <li><strong>Silver Sponsor (20k):</strong> send swag, logo on the website and promotional material, mentors, and an opening ceremony shoutout.</li>
          <li><strong>Bronze Sponsor (10k):</strong> logo on the website and promotional material, and an opening ceremony shoutout.</li>
          <li><strong>IT Community Partner (15k):</strong> send swag, logo on the website and promotional material, an educational workshop, and an opening ceremony shoutout.</li>
          <li><strong>Supporting, Food &amp; Refreshment, ISP and Wallet Partners (15k each):</strong> send swag, logo on the website and promotional material, and an opening ceremony shoutout.</li>
        </ul>
        <h2 class="text-2xl font-serif pt-2">Other ways to help</h2>
        <p class="text-base leading-relaxed">
          Not every partnership had to be cash. The partner tiers above covered food, internet access and community support, and sponsors could also send swag or mentors to help teams with game development. Jukebox, for example, supported Daydream Butwal as our sticker partner. If you would like to support a future event, email <a href="mailto:daydream@butwalhacks.com" class="underline">daydream@butwalhacks.com</a>.
        </p>
      </div>

      <div class="mt-12 text-center">
        <a href="mailto:daydream@butwalhacks.com" class="inline-flex items-center gap-3 bg-gradient-to-r from-[#FCEFC5] via-[#FFD6E8] to-[#CCF4FD] text-[#335969] font-semibold py-4 px-8 rounded-xl shadow hover:shadow-lg hover:scale-[1.02] transition-all">
          <img src="/paper-airplane.png" alt="Contact" class="w-8 h-8" />
          Support a Future Event
        </a>
        <p class="mt-4 text-sm text-[#335969]/80">We'll get back within 24–48 hours with next steps.</p>
      </div>
    </div>
  </div>
</section>
