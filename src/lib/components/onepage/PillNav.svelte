<script lang="ts">
	import ThemeIconToggle from './ThemeIconToggle.svelte';
	import ImpactDialog from './ImpactDialog.svelte';
	import GivingDialog from './GivingDialog.svelte';
	import CvDialog from './CvDialog.svelte';

	let impactDialog: ImpactDialog;
	let givingDialog: GivingDialog;
	let cvDialog: CvDialog;
	let openDialog = $state<'impact' | 'giving' | 'cv' | null>(null);

	export function openImpact() {
		openDialog = 'impact';
		impactDialog.open();
	}

	function openGiving() {
		openDialog = 'giving';
		givingDialog.open();
	}

	function openCv() {
		openDialog = 'cv';
		cvDialog.open();
	}

	function handleDialogClosed() {
		openDialog = null;
	}

	const item =
		'flex h-10 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:text-black dark:hover:text-white';
	const current = 'text-black dark:text-white';
	const idle = 'text-neutral-500 dark:text-neutral-400';
</script>

<nav
	aria-label="Main"
	class="fixed top-5 left-1/2 z-40 flex h-[52px] -translate-x-1/2 items-center overflow-hidden rounded-full bg-[#f8f8f8]/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-[width] duration-300 ease-out dark:bg-neutral-800/80 {openDialog
		? 'w-[52px]'
		: 'w-[276px] px-1.5 py-1'}"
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
			<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-5 w-5">
				<circle cx="12" cy="12" r="9" />
			</svg>
		</a>

		<span aria-hidden="true" class="mx-1.5 h-4 w-px bg-black/10 dark:bg-white/15"></span>

		<span class="{item} {idle} [&>button]:opacity-100"><ThemeIconToggle /></span>
		<button type="button" onclick={openCv} aria-label="CV" class="{item} {idle}">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
				<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
				<path d="M14 3v5h5M9 13h6M9 17h4" />
			</svg>
		</button>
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
<CvDialog bind:this={cvDialog} onclose={handleDialogClosed} />
