<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		src,
		alt,
		fallbackTitle,
		square = false,
		badge
	}: { src?: string; alt: string; fallbackTitle: string; square?: boolean; badge?: Snippet } =
		$props();

	const cover = $derived(
		`${square ? 'aspect-square w-[68%]' : 'aspect-2/3 w-[56%]'} rounded-[4px] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.35)]`
	);
</script>

<div
	class="relative flex aspect-[420/460] items-center justify-center rounded-[20px] bg-[#f5f5f5] dark:bg-neutral-800"
>
	{#if src}
		<img
			{src}
			{alt}
			width={square ? 240 : 96}
			height={square ? 240 : 144}
			loading="lazy"
			class="{cover} object-cover transition-transform duration-500 group-hover:scale-[1.03]"
		/>
	{:else}
		<div class="{cover} flex items-end bg-neutral-200 p-2 text-xs dark:bg-neutral-700">
			{fallbackTitle}
		</div>
	{/if}
	{@render badge?.()}
</div>
