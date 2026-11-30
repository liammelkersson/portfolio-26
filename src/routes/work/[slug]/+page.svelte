<script lang="ts">
	import PillNav from '$lib/components/onepage/PillNav.svelte';
	import AboutDialog from '$lib/components/onepage/AboutDialog.svelte';

	let { data } = $props();
	let item = $derived(data.item);
	let next = $derived(data.next);
	let url = $derived(`https://liammelkersson.xyz/work/${item.slug}`);

	let aboutDialog: AboutDialog;
	let aboutOpen = $state(false);

	function openAbout() {
		aboutOpen = true;
		aboutDialog.open();
	}
</script>

<svelte:head>
	<title>{item.title} · Liam Melkersson</title>
	<meta name="description" content={item.summary} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content="{item.title} · Liam Melkersson" />
	<meta property="og:description" content={item.summary} />
	<meta property="og:image" content="https://liammelkersson.xyz{item.tiles[0].src}" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<PillNav {aboutOpen} onAbout={openAbout} />

<main class="pt-44 pb-16">
	<div class="mx-auto w-full max-w-[25.5rem] px-6">
		<a
			href="/"
			class="text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
			>← Work</a
		>

		<header class="mt-10">
			<h1>{item.title}</h1>
			<p class="text-neutral-500 dark:text-neutral-400">{item.meta}</p>
		</header>

		<div class="mt-5 space-y-5 text-neutral-500 dark:text-neutral-400">
			{#each item.body as paragraph, i (i)}
				<p>{paragraph}</p>
			{/each}
		</div>

		<dl class="mt-10 grid grid-cols-2 gap-6">
			<div>
				<dt>Role</dt>
				<dd class="text-neutral-500 dark:text-neutral-400">{item.role}</dd>
			</div>
			{#if item.link}
				<div>
					<dt>Link</dt>
					<dd>
						<a
							href={item.link.href}
							target="_blank"
							rel="noopener noreferrer"
							class="text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
							>{item.link.label} ↗</a
						>
					</dd>
				</div>
			{/if}
		</dl>
	</div>

	<div class="mx-auto mt-24 grid w-full max-w-[28.5rem] gap-4 px-6">
		{#each item.tiles as tile, i (tile.src)}
			<img
				src={tile.src}
				alt={tile.alt}
				width="1280"
				height="1402"
				loading={i === 0 ? 'eager' : 'lazy'}
				class="block h-auto w-full rounded-[28px] bg-[#f5f5f5] dark:hidden"
			/>
			<img
				src={tile.srcDark}
				alt={tile.alt}
				width="1280"
				height="1402"
				loading={i === 0 ? 'eager' : 'lazy'}
				class="hidden h-auto w-full rounded-[28px] bg-neutral-800 dark:block"
			/>
		{/each}
	</div>

	<div class="mx-auto mt-24 w-full max-w-[25.5rem] px-6">
		<p class="text-neutral-500 dark:text-neutral-400">Next project</p>
		<a href="/work/{next.slug}" class="group inline-block">
			{next.title}
			<span class="inline-block transition-transform group-hover:translate-x-0.5">→</span>
		</a>
	</div>
</main>

<AboutDialog bind:this={aboutDialog} onclose={() => (aboutOpen = false)} />
