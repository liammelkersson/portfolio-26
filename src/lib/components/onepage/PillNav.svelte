<script lang="ts">
	import ThemeIconToggle from './ThemeIconToggle.svelte';
	import ImpactDialog from './ImpactDialog.svelte';
	import GivingDialog from './GivingDialog.svelte';

	let impactDialog: ImpactDialog;
	let givingDialog: GivingDialog;
	let openDialog = $state<'impact' | 'giving' | null>(null);

	export function openImpact() {
		openDialog = 'impact';
		impactDialog.open();
	}

	function openGiving() {
		openDialog = 'giving';
		givingDialog.open();
	}

	function handleDialogClosed() {
		openDialog = null;
	}

	const item =
		'flex h-10 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:text-black dark:hover:text-white';
	const current = 'text-black dark:text-white';
	const idle = 'text-neutral-400 dark:text-neutral-500';
</script>

<nav
	aria-label="Main"
	class="fixed top-5 left-1/2 z-40 flex h-[52px] -translate-x-1/2 items-center overflow-hidden rounded-full bg-[#f8f8f8]/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-[width] duration-300 ease-out dark:bg-neutral-800/80 {openDialog
		? 'w-[52px]'
		: 'w-[228px] px-1.5 py-1'}"
>
	{#if openDialog}
		<div
			aria-hidden="true"
			class="flex h-full w-full items-center justify-center text-neutral-500 dark:text-neutral-400"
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
		</div>
	{:else}
		<a href="/" aria-label="Work" aria-current="page" class="{item} {current}">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-5 w-5">
				<path d="M12.0 8.0 C12.1 7.6 12.4 6.0 12.6 5.5 C12.9 4.9 13.2 4.8 13.5 4.6 C13.8 4.4 14.1 4.3 14.4 4.2 C14.7 4.0 15.0 4.0 15.4 3.9 C15.7 3.9 16.0 3.9 16.4 4.0 C16.7 4.0 17.0 4.1 17.2 4.3 C17.5 4.4 17.7 4.7 17.9 4.9 C18.1 5.2 18.2 5.6 18.3 5.9 C18.3 6.3 18.3 6.7 18.3 7.0 C18.3 7.4 18.2 7.8 18.0 8.2 C17.9 8.6 17.9 8.9 17.4 9.4 C17.0 9.8 15.2 10.6 15.4 10.8 C15.5 11.0 17.5 10.5 18.2 10.5 C19.0 10.5 19.3 10.8 19.8 11.0 C20.3 11.3 20.6 11.6 20.9 11.9 C21.2 12.2 21.4 12.6 21.6 12.9 C21.7 13.3 21.7 13.7 21.6 14.1 C21.6 14.4 21.4 14.8 21.2 15.1 C21.1 15.4 20.8 15.7 20.6 16.0 C20.3 16.2 20.0 16.5 19.7 16.7 C19.4 16.9 19.1 17.1 18.8 17.2 C18.4 17.3 18.0 17.4 17.6 17.4 C17.2 17.3 16.9 17.4 16.3 17.0 C15.7 16.7 14.3 15.1 14.1 15.2 C13.9 15.3 14.9 17.0 15.0 17.7 C15.1 18.3 14.9 18.5 14.8 18.8 C14.6 19.1 14.4 19.3 14.2 19.5 C14.0 19.8 13.8 19.9 13.5 20.1 C13.3 20.3 13.0 20.4 12.7 20.6 C12.5 20.7 12.2 20.9 11.9 21.0 C11.6 21.1 11.3 21.2 11.0 21.2 C10.7 21.2 10.4 21.1 10.1 21.0 C9.8 20.8 9.5 20.6 9.3 20.3 C9.1 20.0 8.9 19.7 8.9 19.2 C8.8 18.8 8.6 18.5 8.8 17.8 C8.9 17.1 10.0 15.3 9.8 15.1 C9.6 15.0 8.3 16.6 7.7 17.0 C7.1 17.4 6.7 17.4 6.2 17.4 C5.8 17.5 5.3 17.5 4.9 17.4 C4.5 17.4 4.0 17.2 3.7 17.0 C3.4 16.8 3.1 16.6 2.9 16.3 C2.7 16.0 2.6 15.6 2.6 15.2 C2.5 14.9 2.6 14.5 2.7 14.1 C2.8 13.7 3.0 13.3 3.2 13.0 C3.4 12.6 3.7 12.3 3.9 12.0 C4.2 11.7 4.5 11.4 4.8 11.2 C5.1 11.0 5.3 10.7 5.9 10.6 C6.5 10.6 8.4 11.0 8.5 10.8 C8.5 10.5 6.6 9.7 6.1 9.2 C5.6 8.8 5.5 8.4 5.4 8.0 C5.2 7.6 5.2 7.2 5.2 6.8 C5.3 6.4 5.4 6.1 5.5 5.8 C5.6 5.5 5.8 5.2 6.0 4.9 C6.2 4.7 6.4 4.4 6.7 4.2 C6.9 4.0 7.2 3.8 7.4 3.6 C7.7 3.4 8.0 3.3 8.3 3.2 C8.6 3.1 9.0 3.1 9.3 3.2 C9.7 3.3 10.0 3.4 10.4 3.7 C10.7 4.0 11.0 4.2 11.3 4.9 C11.6 5.6 11.8 7.9 12.0 7.9 C12.2 8.0 12.4 5.9 12.7 5.3 C12.9 4.7 13.2 4.7 13.5 4.5 C13.8 4.2 14.1 4.1 14.4 4.0 C14.8 3.9 15.1 3.8 15.4 3.8 C15.8 3.7 16.1 3.7 16.4 3.8 C16.8 3.8 17.1 4.0 17.3 4.1 C17.6 4.3 17.9 4.5 18.0 4.8 C18.2 5.1 18.3 5.4 18.4 5.8 C18.5 6.1 18.5 6.6 18.4 6.9 C18.4 7.3 18.2 7.9 18.2 8.1" />
				<path d="M14.2 12.0 C14.1 12.2 14.1 12.8 13.9 13.2 C13.7 13.5 13.3 13.9 12.9 14.1 C12.5 14.2 12.1 14.1 11.6 14.1 C11.2 14.0 10.8 13.9 10.5 13.7 C10.2 13.4 9.9 13.0 9.8 12.6 C9.7 12.2 9.7 11.7 9.8 11.3 C9.9 11.0 10.3 10.6 10.6 10.4 C10.9 10.1 11.3 10.0 11.7 9.9 C12.0 9.8 12.5 9.8 12.9 10.0 C13.2 10.1 13.7 10.4 13.9 10.7 C14.1 11.1 14.1 11.6 14.1 12.0 C14.1 12.4 13.9 12.9 13.8 13.1" />
			</svg>
		</a>

		<span aria-hidden="true" class="mx-1.5 h-4 w-px bg-black/10 dark:bg-white/15"></span>

		<span class="{item} {idle} [&>button]:opacity-100"><ThemeIconToggle /></span>
		<button type="button" onclick={openImpact} aria-label="Sustainability" class="{item} {idle}">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
				<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
				<path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
			</svg>
		</button>
		<button type="button" onclick={openGiving} aria-label="Giving" class="{item} {idle}">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
				<path d="M12 21c1 0 10-5.023 10-12.056 0-5.437-6.837-8.282-10-3.517C8.832.653 2 3.502 2 8.944 2 15.977 11 21 12 21Z" />
			</svg>
		</button>
	{/if}
</nav>

<ImpactDialog bind:this={impactDialog} onclose={handleDialogClosed} />
<GivingDialog bind:this={givingDialog} onclose={handleDialogClosed} />
