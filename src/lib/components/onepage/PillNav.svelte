<script lang="ts">
	import ThemeIconToggle from './ThemeIconToggle.svelte';
	import ImpactDialog from './ImpactDialog.svelte';
	import GivingDialog from './GivingDialog.svelte';

	let { aboutOpen, onAbout }: { aboutOpen: boolean; onAbout: () => void } = $props();

	let impactDialog: ImpactDialog;
	let givingDialog: GivingDialog;

	export function openImpact() {
		impactDialog.open();
	}

	const item =
		'flex h-10 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:text-black dark:hover:text-white';
	const current = 'text-black dark:text-white';
	const idle = 'text-neutral-400 dark:text-neutral-500';
</script>

<nav
	aria-label="Main"
	class="fixed top-5 left-1/2 z-40 flex -translate-x-1/2 items-center rounded-full bg-[#f5f5f5]/80 px-1.5 py-1 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl dark:bg-neutral-800/80"
>
	<a href="/" aria-label="Work" aria-current={aboutOpen ? undefined : 'page'} class="{item} {aboutOpen ? idle : current}">
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-4.5 w-4.5">
			<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h3.6a2 2 0 0 1 1.4.6L12 6h6.5A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
		</svg>
	</a>
	<button type="button" onclick={onAbout} aria-label="About" aria-expanded={aboutOpen} class="{item} {aboutOpen ? current : idle}">
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-4.5 w-4.5">
			<circle cx="12" cy="8" r="4" />
			<path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z" />
		</svg>
	</button>

	<span aria-hidden="true" class="mx-1.5 h-4 w-px bg-black/10 dark:bg-white/15"></span>

	<span class="{item} {idle} [&>button]:opacity-100"><ThemeIconToggle /></span>
	<button type="button" onclick={() => impactDialog.open()} aria-label="Sustainability" class="{item} {idle}">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
			<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
			<path d="M5 19c3-4 6-6.5 9-8" />
		</svg>
	</button>
	<button type="button" onclick={() => givingDialog.open()} aria-label="Giving" class="{item} {idle}">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
			<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z" />
		</svg>
	</button>
</nav>

<ImpactDialog bind:this={impactDialog} />
<GivingDialog bind:this={givingDialog} />
