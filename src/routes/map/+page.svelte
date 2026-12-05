<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	
	/** @type {import('./$types').PageData} */
	export let data;
	
	let mapContainer: HTMLElement;
	let map: any;
	
	onMount(() => {
		if (browser) {
			// Mouse trail setup
			let mouseTrailPoints: Array<{ x: number; y: number }> = [];
			const maxTrailLength = 15;
			let animationId: number;
			
			// Rainbow trail configuration - adjust these to tune the effect
			const colorChangeSpeed = 400; // Lower = faster color changes (was 800)
			const trailColorSpan = 25; // Degrees of color variation across trail length (was 15)
			const trailThicknessStart = 3; // Path thickness at tail (oldest points)
			const trailThicknessEnd = 8; // Path thickness at mouse (newest points)
			
			function getHueFromIndex(index: number): number {
				return (index * 24) % 360; // Rainbow cycle through hues
			}
			
			function updateMouseTrail(e: MouseEvent) {
				// Get fresh references to all SVG containers
				const svgs = [
					document.querySelector('#trail-svg-blur'),
					// document.querySelector('#trail-svg-main')
				];
				if (svgs.find(svg => !svg)) return;
				
				const x = e.clientX;
				const y = e.clientY;
				
				mouseTrailPoints.push({ x, y });
				
				// Keep trail at max length
				if (mouseTrailPoints.length > maxTrailLength) {
					mouseTrailPoints.shift();
				}
				
				// Clear existing paths and gradients
				if (mouseTrailPoints.length > 1) {
					svgs.forEach((svg: any) => {
						// Clear old elements
						const oldPaths = svg.querySelectorAll('.trail-segment');
						const oldGradients = svg.querySelectorAll('.segment-gradient');
						oldPaths.forEach((path: any) => path.remove());
						oldGradients.forEach((grad: any) => grad.remove());
						
						// Ensure defs exists
						let defs = svg.querySelector('defs');
						if (!defs) {
							defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
							svg.appendChild(defs);
						}
					});
					
					// Create individual path segments with gradient colors
					for (let i = 0; i < mouseTrailPoints.length - 1; i++) {
						const progress = i / (mouseTrailPoints.length - 1);
						const nextProgress = (i + 1) / (mouseTrailPoints.length - 1);
						
						// Base color changes slowly over time, with subtle variations along trail
						const baseHue = getHueFromIndex(Date.now() / colorChangeSpeed);
						const hue1 = baseHue - (progress * trailColorSpan);
						const hue2 = baseHue - (nextProgress * trailColorSpan);
						
						// Create paths in all SVGs
						svgs.forEach((svg: any, svgIndex: number) => {
							if (!svg) return;
							
							const defs = svg.querySelector('defs');
							if (!defs) return;
							
							// Create gradient for this segment (unique ID per SVG)
							const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
							gradient.classList.add('segment-gradient');
							gradient.setAttribute('id', `segment-gradient-${svgIndex}-${i}`);
							gradient.setAttribute('x1', '0%');
							gradient.setAttribute('y1', '0%');
							gradient.setAttribute('x2', '100%');
							gradient.setAttribute('y2', '0%');
							
							const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
							stop1.setAttribute('offset', '0%');
							stop1.setAttribute('stop-color', `hsl(${hue1}, 70%, 60%)`);
							
							const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
							stop2.setAttribute('offset', '100%');
							stop2.setAttribute('stop-color', `hsl(${hue2}, 70%, 60%)`);
							
							gradient.appendChild(stop1);
							gradient.appendChild(stop2);
							defs.appendChild(gradient);
							
							// Create path with gradient stroke - bigger at mouse (newest), smaller at tail (oldest)
							const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
							path.classList.add('trail-segment');
							path.setAttribute('d', `M${mouseTrailPoints[i].x},${mouseTrailPoints[i].y} L${mouseTrailPoints[i + 1].x},${mouseTrailPoints[i + 1].y}`);
							path.setAttribute('stroke', `url(#segment-gradient-${svgIndex}-${i})`);
							path.setAttribute('stroke-width', `${trailThicknessStart + (trailThicknessEnd - trailThicknessStart) * progress}`);
							path.setAttribute('stroke-linecap', 'round');
							path.setAttribute('stroke-linejoin', 'round');
							path.setAttribute('fill', 'none');
							
							svg.appendChild(path);
						});
					}
				}
			}
			
			function clearMouseTrail() {
				mouseTrailPoints = [];
				const svgs = [
					document.querySelector('#trail-svg-blur'),
					// document.querySelector('#trail-svg-main')
				];
				svgs.forEach((svg: any) => {
					if (svg) {
						const oldPaths = svg.querySelectorAll('.trail-segment');
						oldPaths.forEach((path: any) => path.remove());
					}
				});
			}
			
			// Trail fade animation - only remove points every few frames
			let frameCount = 0;
			function animateTrail() {
				frameCount++;
				
				// Only remove points every 3 frames to slow down the fade
				if (frameCount % 3 === 0 && mouseTrailPoints.length > 0) {
					mouseTrailPoints.shift();
					
					// Redraw trail segments with updated colors
					const svgs = [
						document.querySelector('#trail-svg-blur'),
						// document.querySelector('#trail-svg-main')
					];
					if (mouseTrailPoints.length > 1 && !svgs.find(svg => !svg)) {
						svgs.forEach((svg: any) => {
							// Clear old elements
							const oldPaths = svg.querySelectorAll('.trail-segment');
							const oldGradients = svg.querySelectorAll('.segment-gradient');
							oldPaths.forEach((path: any) => path.remove());
							oldGradients.forEach((grad: any) => grad.remove());
							
							// Ensure defs exists
							let defs = svg.querySelector('defs');
							if (!defs) {
								defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
								svg.appendChild(defs);
							}
						});
						
						// Redraw segments with gradients
						for (let i = 0; i < mouseTrailPoints.length - 1; i++) {
							const progress = i / (mouseTrailPoints.length - 1);
							const nextProgress = (i + 1) / (mouseTrailPoints.length - 1);
							
							// Base color changes slowly over time, with subtle variations along trail
							const baseHue = getHueFromIndex(Date.now() / colorChangeSpeed);
							const hue1 = baseHue - (progress * trailColorSpan);
							const hue2 = baseHue - (nextProgress * trailColorSpan);
							
							// Create paths in all SVGs
							svgs.forEach((svg: any, svgIndex: number) => {
								if (!svg) return;
								
								const defs = svg.querySelector('defs');
								if (!defs) return;
								
								// Create gradient
								const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
								gradient.classList.add('segment-gradient');
								gradient.setAttribute('id', `segment-gradient-${svgIndex}-${i}`);
								gradient.setAttribute('x1', '0%');
								gradient.setAttribute('y1', '0%');
								gradient.setAttribute('x2', '100%');
								gradient.setAttribute('y2', '0%');
								
								const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
								stop1.setAttribute('offset', '0%');
								stop1.setAttribute('stop-color', `hsl(${hue1}, 70%, 60%)`);
								
								const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
								stop2.setAttribute('offset', '100%');
								stop2.setAttribute('stop-color', `hsl(${hue2}, 70%, 60%)`);
								
								gradient.appendChild(stop1);
								gradient.appendChild(stop2);
								defs.appendChild(gradient);
								
								// Create path - bigger at mouse (newest), smaller at tail (oldest)
								const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
								path.classList.add('trail-segment');
								path.setAttribute('d', `M${mouseTrailPoints[i].x},${mouseTrailPoints[i].y} L${mouseTrailPoints[i + 1].x},${mouseTrailPoints[i + 1].y}`);
								path.setAttribute('stroke', `url(#segment-gradient-${svgIndex}-${i})`);
								path.setAttribute('stroke-width', `${trailThicknessStart + (trailThicknessEnd - trailThicknessStart) * progress}`);
								path.setAttribute('stroke-linecap', 'round');
								path.setAttribute('stroke-linejoin', 'round');
								path.setAttribute('fill', 'none');
								
								svg.appendChild(path);
							});
						}
					}
				}
				
				animationId = requestAnimationFrame(animateTrail);
			}
			
			// Wait for DOM and get elements
			setTimeout(() => {
				const svgs = [
					document.querySelector('#trail-svg-blur'),
					// document.querySelector('#trail-svg-main')
				];
				
				if (!svgs.find(svg => !svg)) {
					// Event listeners
					document.addEventListener('mousemove', updateMouseTrail);
					document.addEventListener('mouseleave', clearMouseTrail);
					
					// Start animation loop
					animateTrail();
				}
			}, 100);
			
			// Initialize Leaflet
			import('leaflet').then((L) => {
				// Load CSS
				const link = document.createElement('link');
				link.rel = 'stylesheet';
				link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
				document.head.appendChild(link);
				
				// Initialize map
				map = L.map(mapContainer, {
					minZoom: 2,
					maxZoom: 18
				}).setView([20, 0], 2);
				
				// Add tile layer with custom styling
				L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
					attribution: '© OpenStreetMap contributors © CARTO',
					detectRetina: true
				}).addTo(map);
				
				// Create custom icon using map-flag.png
				const flagIcon = L.icon({
					iconUrl: '/map-flag.png',
					iconSize: [32, 32],
					iconAnchor: [16, 32],
					popupAnchor: [0, -32]
				});
				
				// Add markers for each location (data is prerendered)
				data.locations.forEach((location: any) => {
					if (location.lat && location.lng) {
						const marker = L.marker([location.lat, location.lng], { icon: flagIcon })
							.addTo(map);
						
						// Create popup that shows on hover
						const popup = L.popup({
							closeButton: false,
							className: 'custom-popup'
						}).setContent(location.event_name);
						
						marker.bindPopup(popup);
						
						// Show popup on hover, hide on mouseout
						marker.on('mouseover', () => {
							marker.openPopup();
						});
						marker.on('mouseout', () => {
							marker.closePopup();
						});
					}
				});
			});
			
			// Cleanup function
			return () => {
				document.removeEventListener('mousemove', updateMouseTrail);
				document.removeEventListener('mouseleave', clearMouseTrail);
				if (animationId) {
					cancelAnimationFrame(animationId);
				}
			};
		}
	});
</script>

<svelte:head>
	<title>Daydream Game Jams Around the World | Butwal Hacks</title>
	<meta name="description" content="Daydream is the Hack Club game jam for teens, held in about 100 cities. See how it works and find Daydream Butwal, held October 10–12, 2025 in Butwal, Nepal." />
	<link rel="canonical" href="https://daydream.butwalhacks.com/map" />
	<meta property="og:title" content="Daydream Game Jams Around the World | Butwal Hacks" />
	<meta property="og:description" content="Daydream is the Hack Club game jam for teens, held in about 100 cities. See how it works and find Daydream Butwal, held October 10–12, 2025 in Butwal, Nepal." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://daydream.butwalhacks.com/map" />
	<meta name="twitter:title" content="Daydream Game Jams Around the World | Butwal Hacks" />
	<meta name="twitter:description" content="Daydream is the Hack Club game jam for teens, held in about 100 cities. See how it works and find Daydream Butwal, held October 10–12, 2025 in Butwal, Nepal." />
</svelte:head>

<!-- Mouse trailer SVGs -->
<!-- Background blurred layer -->
<!-- svelte-ignore component_name_lowercase -->
<svg id="trail-svg-blur" class="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]" style="filter: blur(10px); opacity: 0.75">
	<!-- Individual path segments will be added here dynamically -->
</svg>

<!-- Foreground sharp layer -->
<!-- svelte-ignore component_name_lowercase -->
<svg id="trail-svg-main" class="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]" style="filter: blur(3px) saturate(0) brightness(1000); opacity: 0.25">
	<!-- Individual path segments will be added here dynamically -->
</svg>

<div bind:this={mapContainer} class="w-full h-[70vh]" aria-label="Map"></div>

<main class="max-w-3xl mx-auto px-6 py-12 text-[#335969] font-sans space-y-6">
	<h1 class="text-4xl font-serif">Daydream game jams around the world</h1>
	<p class="text-lg leading-relaxed">
		Daydream is Hack Club’s game jam for teenagers. It ran in about 100 cities at the same time, and each city’s event was organized locally by a team of students. Every Daydream followed the same idea: get together with other teens, learn some game development, and ship a game that anyone can play online.
	</p>

	<h2 class="text-2xl font-serif">Daydream Butwal</h2>
	<p class="leading-relaxed">
		The Butwal edition was organized by Butwal Hacks and held on <strong>October 10–12, 2025</strong> at <strong>Arambha Resort, Butwal, Nepal</strong>. It was free for high-school and upper-middle-school students of every skill level, with food, swag and workshops included. The event has now ended. Thank you to everyone who came!
	</p>
	<p class="leading-relaxed">
		See the <a href="/event-map" class="underline text-[#4477A3] hover:text-[#335969]">Daydream Butwal venue page</a> for the location and directions, or go back to the <a href="/" class="underline text-[#4477A3] hover:text-[#335969]">Daydream Butwal home page</a>.
	</p>

	<h2 class="text-2xl font-serif">How a Daydream works</h2>
	<ol class="list-decimal pl-6 space-y-2 leading-relaxed">
		<li>Sign up for the Daydream in your city.</li>
		<li>Attend a workshop and learn about game development. Workshops ran before and during the event, on Slack and in person, and used Godot.</li>
		<li>Find a team of other teenagers at the event.</li>
		<li>Start building your game. No experience is needed.</li>
		<li>Share what you made with the world. Every game has to be published on itch.io so other participants can play it.</li>
	</ol>
	<p class="leading-relaxed">
		Any kind of game is welcome, from platformers and clicker games to visual novels, as long as it runs online on itch.io.
	</p>

	<h2 class="text-2xl font-serif">Need inspiration?</h2>
	<p class="leading-relaxed">
		These games from past Hack Club hackathons were shared with Daydream participants as examples of what a small team can ship in a weekend: <em>Remedy Renemy</em> by Tongyu and Kai Ling, <em>Not an Idle</em> by Armand, and <em>SPEEDTICKERS</em> by Agustin.
	</p>

	<h2 class="text-2xl font-serif">Run a Daydream in your city</h2>
	<p class="leading-relaxed">
		Want to organize one? Read the <a href="/guide" class="underline text-[#4477A3] hover:text-[#335969]">Daydream organizer guide</a>, which covers the website, venue, sponsors, outreach, logistics and the day itself. You can also contact Hack Club at <a href="mailto:daydream@hackclub.com" class="underline text-[#4477A3] hover:text-[#335969]">daydream@hackclub.com</a> or join the #daydream channel on the <a href="https://hackclub.com/slack" class="underline text-[#4477A3] hover:text-[#335969]">Hack Club Slack</a>. Other cities are listed at <a href="https://daydream.hackclub.com" class="underline text-[#4477A3] hover:text-[#335969]">daydream.hackclub.com</a>.
	</p>
</main>


<style>
	:global(body) {
		margin: 0;
		padding: 0;
	}
	
	/* Map container styling */
	:global(.leaflet-container) {
		background: linear-gradient(135deg, #CCF4FD 0%, #B8D9F8 100%) !important;
		border-radius: 16px !important;
		overflow: hidden !important;
	}
	
	/* Map controls styling */
	:global(.leaflet-control-zoom a) {
		background: #44DBC8 !important;
		border: 2px solid #3CC2AF !important;
		color: white !important;
		border-radius: 8px !important;
		box-shadow: 0 4px 12px rgba(68, 219, 200, 0.3) !important;
		transition: all 0.2s ease-in-out !important;
	}
	
	:global(.leaflet-control-zoom a:hover) {
		background: #3CC2AF !important;
		transform: translateY(-1px) !important;
		box-shadow: 0 6px 16px rgba(68, 219, 200, 0.4) !important;
	}
	
	:global(.leaflet-control-attribution) {
		background: rgba(252, 247, 196, 0.9) !important;
		border: 1px solid #D3B180 !important;
		border-radius: 8px !important;
		color: #78531D !important;
		font-family: 'Atkinson Hyperlegible', system-ui, sans-serif !important;
		backdrop-filter: blur(8px) !important;
		display: none !important;
	}
	
	:global(.leaflet-control-attribution a) {
		color: #4477A3 !important;
		text-decoration: none !important;
	}
	
	:global(.leaflet-control-attribution a:hover) {
		color: #44DBC8 !important;
	}
	
	/* Custom popup styling */
	:global(.custom-popup .leaflet-popup-content-wrapper) {
		background: #FFFBDF !important;
		border: 1px solid #D3B180 !important;
		border-radius: 8px !important;
		box-shadow: 0 4px 8px rgba(211, 177, 128, 0.15) !important;
		font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif !important;
	}
	
	:global(.custom-popup .leaflet-popup-content) {
		margin: 8px 12px !important;
		color: #78531D !important;
		font-size: 14px !important;
		font-weight: 500 !important;
		line-height: 1.2 !important;
	}
	
	:global(.custom-popup .leaflet-popup-tip) {
		background: #FFFBDF !important;
		border: 1px solid #D3B180 !important;
		border-top: none !important;
		border-right: none !important;
	}
	
	/* Tile layer filter for softer appearance */
	:global(.leaflet-tile-pane) {
		filter: hue-rotate(5deg) saturate(0.8) brightness(1.1) !important;
	}
</style>
