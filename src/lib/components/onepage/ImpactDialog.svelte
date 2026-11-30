<script lang="ts">
	import ImpactFigureList from './ImpactFigureList.svelte';

	let dialog: HTMLDialogElement;
	let hasOpened = $state(false);

	let { onclose }: { onclose?: () => void } = $props();

	export function open() {
		hasOpened = true;
		dialog.showModal();
	}

	function closeOnBackdropClick(event: MouseEvent) {
		if (event.target === dialog) dialog.close();
	}
</script>

<dialog
	bind:this={dialog}
	onclick={closeOnBackdropClick}
	onclose={() => onclose?.()}
	aria-labelledby="impact-title"
	class="m-auto w-[calc(100%-2rem)] max-w-[25.5rem] overflow-visible bg-transparent p-0 text-black backdrop:bg-white/60 backdrop:backdrop-blur-xl dark:text-white dark:backdrop:bg-[#1a1a1a]/70"
>
	<div class="rounded-[28px] bg-white px-6 py-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] dark:bg-neutral-900">
		<h2 id="impact-title">Impact</h2>
		{#if hasOpened}
			<ImpactFigureList />
		{/if}
	</div>
	<button
		type="button"
		onclick={() => dialog.close()}
		aria-label="Close"
		class="fixed top-5 left-1/2 z-50 flex h-[52px] w-[52px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-[#f8f8f8]/80 text-neutral-500 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-colors hover:text-black dark:bg-neutral-800/80 dark:text-neutral-400 dark:hover:text-white"
	>
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			aria-hidden="true"
			class="h-4 w-4"
		>
			<path d="M6 6l12 12M18 6 6 18" />
		</svg>
	</button>
</dialog>
