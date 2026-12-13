<script lang="ts">
	import ThemeIconToggle from '$lib/components/onepage/ThemeIconToggle.svelte';

	let { data } = $props();
	let item = $derived(data.item);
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

<main class="pt-16 pb-16">
	<div class="mx-auto mb-28 flex w-full max-w-[25.5rem] items-center justify-between gap-6 px-6 lg:max-w-5xl">
		<a href="/" class="transition-colors hover:text-neutral-500 dark:hover:text-neutral-400">Liam Melkersson</a>
		<span class="-mr-1 flex text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
			><ThemeIconToggle /></span
		>
	</div>
	<div
		class="mx-auto w-full max-w-[25.5rem] px-6 lg:grid lg:max-w-5xl lg:grid-cols-[22rem_1fr] lg:items-start lg:gap-16"
	>
		<div class="lg:sticky lg:top-40">
			<header>
				<img
					src={item.icon}
					alt=""
					width="64"
					height="64"
					class="mb-6 h-16 w-16 rounded-[15px] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.25)]"
				/>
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

		<div class="mt-24 grid w-full max-w-[28.5rem] gap-4 lg:mt-0 lg:max-w-none">
			{#each item.tiles as tile, i (tile.src)}
				<img
					src={tile.src}
					alt={tile.alt}
					width="1280"
					height="1402"
					loading={i === 0 ? 'eager' : 'lazy'}
					class="block h-auto w-full rounded-[28px] bg-[#f8f8f8] dark:hidden"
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
	</div>
</main>
