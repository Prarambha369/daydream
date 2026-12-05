<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import GuideSidebar from '$lib/components/GuideSidebar.svelte';
	import { page } from '$app/stores';

	// Title and description for each guide page (search engines want them unique).
	const pageMeta: Record<string, { title: string; description: string }> = {
		"/guide": {
			title: "Daydream Organizer Guide: How to Run a Teen Game Jam",
			description:
				"The Daydream organizer guide: how to plan a game jam for teens, from your website and venue to sponsors, outreach, branding, logistics and the day of the event."
		},
		"/guide/website": {
			title: "Build Your Daydream Event Website | Organizer Guide",
			description:
				"How to set up a Daydream event website: fork the hackclub/daydream repo, configure your city, sponsors and schedule, then open a pull request to publish it."
		},
		"/guide/venue": {
			title: "Finding a Hackathon Venue | Daydream Organizer Guide",
			description:
				"How to find a venue for your Daydream game jam: make a list of places, find the right contact, ask them to host you, follow up, and handle a yes or a no."
		},
		"/guide/sponsors": {
			title: "Getting Sponsors for a Game Jam | Daydream Guide",
			description:
				"How to fund a Daydream game jam: make a budget, find companies, write a prospectus and email template, follow up with sponsors, and use the Jukebox credit."
		},
		"/guide/outreach": {
			title: "Outreach: Getting Teens to Sign Up | Daydream Guide",
			description:
				"Five outreach steps to fill your Daydream game jam: email teachers and local groups, post on Instagram and Discord, reach parents, and put up physical posters."
		},
		"/guide/branding": {
			title: "Branding Your Game Jam | Daydream Organizer Guide",
			description:
				"How to use the official Daydream branding guide for Instagram posts, posters and custom merch, plus where to get stickers and prints for your game jam event."
		},
		"/guide/logistics": {
			title: "Hackathon Logistics and Run of Show | Daydream Guide",
			description:
				"Plan the details of a Daydream game jam: a run of show, the people you need, shipping on itch.io, voting on Podium, small prizes and getting waivers signed."
		},
		"/guide/day-of": {
			title: "Running the Day of Your Hackathon | Daydream Guide",
			description:
				"How to run the day of a Daydream game jam: the three laws for organizers plus a checklist for doors, opening ceremony, the jam itself, demos, voting and prizes."
		},
		"/guide/merch": {
			title: "Hackathon Merch, Badges and Swag | Daydream Guide",
			description:
				"Merch tips for Daydream organizers: what HQ sends, how to make badges and lanyards, keeping costs down, proofing print renders, and a checklist before ordering."
		}
	};

	$: path = $page.url.pathname.replace(/\/$/, '') || '/guide';
	$: meta = pageMeta[path] ?? pageMeta['/guide'];
	$: canonical = `https://daydream.butwalhacks.com${path}`;

	let cloudBg: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		
		if (cloudBg) {
			gsap.to(cloudBg, {
				yPercent: 60,
				ease: "none",
				scrollTrigger: {
					trigger: document.body,
					start: "top top",
					end: "bottom top",
					scrub: true
				}
			});
		}
	});
</script>

<svelte:head>
	<title>{meta.title}</title>
	<meta name="description" content={meta.description} />
	<meta name="keywords" content="hackathon, game jam, organizing, guide, planning, logistics, venue, sponsors, outreach, Daydream" />
	<link rel="canonical" href={canonical} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.description} />
</svelte:head>

<style>
	/* for overscroll */
	:global(body, html) {
		background: #e6faff;
	}
</style>

<div class="min-h-screen bg-gradient-to-b from-[#def6fc] to-[#deeefc] relative overflow-hidden">
	<!-- Brushstroke texture overlay -->
	<div bind:this={cloudBg} class="absolute inset-0 bg-[url('/cloud-texture-bg.png')] bg-size-[auto_50vh] bg-repeat pointer-events-none opacity-20"></div>
	<div class="absolute inset-0 bg-[url('/brushstroking.png')] bg-repeat mix-blend-overlay opacity-60 pointer-events-none"></div>
	
	<GuideSidebar />
	<div class="lg:ml-90 prose prose-lg max-w-4xl mx-auto px-4 lg:px-16 lg:pl-24 py-16 prose-h1:font-serif prose-h1:not-first:mt-16 text-guide-text prose-bold relative z-10 prose-li:my-1">
		<slot />
	</div>
</div>
