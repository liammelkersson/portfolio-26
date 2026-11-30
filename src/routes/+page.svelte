<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import PillNav from '$lib/components/onepage/PillNav.svelte';
	import AboutDialog from '$lib/components/onepage/AboutDialog.svelte';
	import RecentBooks from '$lib/components/onepage/RecentBooks.svelte';
	import RecentMovies from '$lib/components/onepage/RecentMovies.svelte';
	import AlbumsOfTheYear from '$lib/components/onepage/AlbumsOfTheYear.svelte';
	import Timeline from '$lib/components/onepage/Timeline.svelte';
	import ImpactDialog from '$lib/components/onepage/ImpactDialog.svelte';
	import DesignerWord from '$lib/components/onepage/DesignerWord.svelte';
	import WorkRow from '$lib/components/onepage/WorkRow.svelte';
	import ContactBlock from '$lib/components/onepage/ContactBlock.svelte';
	import WestHamResult from '$lib/components/onepage/WestHamResult.svelte';
	import HobbyWord from '$lib/components/onepage/HobbyWord.svelte';

	let impactDialog: ImpactDialog;
	let aboutDialog: AboutDialog;
	let aboutOpen = $state(false);

	function openAbout() {
		aboutOpen = true;
		aboutDialog.open();
	}

	const personSchema = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Liam Melkersson',
		url: 'https://liammelkersson.xyz/',
		image: 'https://liammelkersson.xyz/portrait.jpg',
		jobTitle: 'Designer & Web Developer',
		worksFor: {
			'@type': 'Organization',
			name: 'Awaio',
			url: 'https://awaio.com'
		},
		email: 'mailto:liam@awaio.com',
		sameAs: [
			'https://www.linkedin.com/in/liammelkersson',
			'https://dribbble.com/liammelkersson',
			'https://www.instagram.com/liammelkersson',
			'https://www.pinterest.com/liammelkersson'
		]
	};
</script>

<svelte:head>
	<title>Liam Melkersson — Design &amp; Web</title>
	<meta
		name="description"
		content="Liam Melkersson, designer at Awaio doing websites, apps and brands. Plus the movies, books, and albums I’m into, and a timeline of my work."
	/>
	<link rel="canonical" href="https://liammelkersson.xyz/" />

	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://liammelkersson.xyz/" />
	<meta property="og:title" content="Liam Melkersson — Design & Web" />
	<meta property="og:description" content="Liam Melkersson, designer at Awaio. Websites, apps, brands, and the things I’m into." />
	<meta property="og:image" content="https://liammelkersson.xyz/portrait.jpg" />
	<meta property="og:image:width" content="640" />
	<meta property="og:image:height" content="640" />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="Liam Melkersson — Design & Web" />
	<meta name="twitter:description" content="Liam Melkersson, designer at Awaio. Websites, apps, brands, and the things I’m into." />
	<meta name="twitter:image" content="https://liammelkersson.xyz/portrait.jpg" />

	{@html `<script type="application/ld+json">${JSON.stringify(personSchema)}</script>`}
</svelte:head>

<PillNav {aboutOpen} onAbout={openAbout} />

<main class="pt-44 pb-8">
	<div class="mx-auto w-full max-w-[25.5rem] px-6">
		<header class="mb-32">
			<h1>Liam Melkersson</h1>
			<p class="mt-5 text-neutral-500 dark:text-neutral-400">
				yo! i'm a <DesignerWord /> at awaio in jönköping, doing websites, apps, brands and
				other digital design stuff. lately i build a lot of my own apps too.
			</p>
			<p class="mt-5 text-neutral-500 dark:text-neutral-400">
				here's some recent work. further down is the stuff i'm into: movies, books and music.
			</p>
			<p class="mt-5 text-neutral-500 dark:text-neutral-400">
				outside of all of that i like <HobbyWord hobby="climbing" />, <HobbyWord hobby="running" /> and going to <HobbyWord hobby="concerts" />. oh and also the
				football team i support is west ham<WestHamResult />
			</p>
		</header>
	</div>

	<WorkRow />

	<div class="mx-auto w-full max-w-[25.5rem] px-6">
		<ContactBlock />

		<div class="mt-16">
			<RecentMovies />
			<RecentBooks />
			<AlbumsOfTheYear />
			<Timeline />
		</div>
	</div>
</main>

<div class="mx-auto w-full max-w-[40rem]">
	<Footer onOpenImpact={() => impactDialog.open()} />
</div>
<ImpactDialog bind:this={impactDialog} />
<AboutDialog bind:this={aboutDialog} onclose={() => (aboutOpen = false)} />
