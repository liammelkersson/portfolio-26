<script lang="ts">
	import ThemeIconToggle from '$lib/components/onepage/ThemeIconToggle.svelte';

	let { data } = $props();
	let item = $derived(data.item);
	let next = $derived(data.next);
	let url = $derived(`https://liammelkersson.xyz/work/${item.slug}`);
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

<main class="pt-16 pb-8">
	<div class="mx-auto w-full max-w-[40rem] px-6">
		<nav class="flex items-center justify-between gap-6">
			<a
				href="/"
				class="text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
				>← Liam Melkersson</a
			>
			<ThemeIconToggle />
		</nav>

		<header class="mt-16">
			<h1>{item.title}</h1>
			<p class="text-neutral-500 dark:text-neutral-400">{item.meta}</p>
		</header>

		<div class="mt-8 max-w-[28rem] space-y-5 leading-relaxed text-neutral-500 dark:text-neutral-400">
			{#each item.body as paragraph, i (i)}
				<p>{paragraph}</p>
			{/each}
		</div>

		<dl class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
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

	<div class="mx-auto mt-16 grid w-full max-w-[56rem] gap-5 px-6 sm:grid-cols-2">
		{#each item.tiles as tile, i (tile.src)}
			<img
				src={tile.src}
				alt={tile.alt}
				width="1280"
				height="1402"
				loading={i === 0 ? 'eager' : 'lazy'}
				class="block h-auto w-full rounded-[28px] bg-[#f5f5f5] dark:bg-neutral-800"
			/>
		{/each}
	</div>

	<div class="mx-auto mt-16 w-full max-w-[40rem] px-6">
		<p class="text-neutral-500 dark:text-neutral-400">Next project</p>
		<a href="/work/{next.slug}" class="group inline-block">
			{next.title}
			<span class="inline-block transition-transform group-hover:translate-x-0.5">→</span>
		</a>
	</div>
</main>
