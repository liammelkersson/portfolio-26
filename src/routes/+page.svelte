<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import ThemeIconToggle from '$lib/components/onepage/ThemeIconToggle.svelte';
	import ImpactDialog from '$lib/components/onepage/ImpactDialog.svelte';
	import RecentBooks from '$lib/components/onepage/RecentBooks.svelte';
	import RecentMovies from '$lib/components/onepage/RecentMovies.svelte';
	import AlbumsOfTheYear from '$lib/components/onepage/AlbumsOfTheYear.svelte';
	import WorkRow from '$lib/components/onepage/WorkRow.svelte';
	import ContactBlock from '$lib/components/onepage/ContactBlock.svelte';

	let impactDialog: ImpactDialog;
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

<main class="pt-56 pb-8">
	<div class="mx-auto w-full max-w-[25.5rem] px-6">
		<header class="mb-32">
			<div class="flex items-center justify-between gap-6">
				<h1>Liam Melkersson</h1>
				<span class="-mr-1 flex text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
					><ThemeIconToggle /></span
				>
			</div>
			<p class="mt-5 text-neutral-500 dark:text-neutral-400">
				designer at awaio in jönköping. websites, apps and brands, plus a few apps of my own.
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
		</div>
	</div>
</main>

<div class="mx-auto w-full max-w-[25.5rem]">
	<Footer onOpenImpact={() => impactDialog.open()} />
</div>

<ImpactDialog bind:this={impactDialog} />
