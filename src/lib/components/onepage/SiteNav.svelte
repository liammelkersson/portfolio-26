<script lang="ts">
	import ImpactDialog from './ImpactDialog.svelte';
	import GivingDialog from './GivingDialog.svelte';
	import CvDialog from './CvDialog.svelte';
	import { applyDarkScheme, isDarkSchemeActive } from '$lib/theme/colorScheme';

	let { label = 'home' }: { label?: string } = $props();

	let impactDialog: ImpactDialog;
	let givingDialog: GivingDialog;
	let cvDialog: CvDialog;
	let open = $state(false);
	let isDark = $state(false);
	let root: HTMLElement;

	$effect(() => {
		isDark = isDarkSchemeActive();
	});

	export function openImpact() {
		open = false;
		impactDialog.open();
	}

	function openDialog(dialog: { open: () => void }) {
		open = false;
		dialog.open();
	}

	function toggleDarkScheme() {
		isDark = !isDark;
		applyDarkScheme(isDark);
	}

	function closeOnOutside(event: PointerEvent) {
		if (open && !root.contains(event.target as Node)) open = false;
	}

	function closeOnEscape(event: KeyboardEvent) {
		if (open && event.key === 'Escape') open = false;
	}

	const row =
		'flex h-9 w-full cursor-pointer items-center rounded-[3px] px-2.5 text-left transition-colors duration-150 hover:bg-white/10 dark:hover:bg-black/5';
</script>

<svelte:window onpointerdown={closeOnOutside} onkeydown={closeOnEscape} />

<div
	bind:this={root}
	class="w-44 overflow-hidden rounded-[4px] bg-[#1a1a1a] text-[13px] text-white dark:bg-[#f8f8f8] dark:text-black"
>
	<button
		type="button"
		onclick={() => (open = !open)}
		aria-expanded={open}
		aria-controls="site-menu"
		class="flex h-11 w-full cursor-pointer items-center gap-2.5 pr-3 pl-3.5"
	>
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-3.5 w-3.5 shrink-0">
			<circle cx="12" cy="12" r="9" />
		</svg>
		<span class="min-w-0 flex-1 truncate text-left">{label}</span>
		<span aria-hidden="true" class="relative h-4 w-4 shrink-0 opacity-60">
			<span
				class="absolute top-1/2 left-1/2 h-[3px] w-[3px] -translate-1/2 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none {open
					? 'scale-0'
					: 'scale-100 delay-150'}"
			></span>
			<span
				class="absolute top-1/2 left-1/2 h-px -translate-1/2 bg-current transition-[width,rotate] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none {open
					? 'w-3 rotate-45 delay-100'
					: 'w-0 rotate-0'}"
			></span>
			<span
				class="absolute top-1/2 left-1/2 h-px -translate-1/2 bg-current transition-[width,rotate] duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none {open
					? 'w-3 -rotate-45 delay-100'
					: 'w-0 rotate-0'}"
			></span>
		</span>
	</button>

	<div
		id="site-menu"
		inert={!open}
		class="grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none {open
			? 'grid-rows-[1fr]'
			: 'grid-rows-[0fr]'}"
	>
		<nav
			aria-label="Main"
			class="min-h-0 transition-[opacity,translate] duration-200 motion-reduce:transition-none {open
				? 'translate-y-0 opacity-100 delay-100'
				: '-translate-y-2 opacity-0'}"
		>
			<div class="flex flex-col border-t border-white/10 p-1.5 dark:border-black/10">
				<a href="/" class={row}>home</a>
				<button type="button" onclick={() => openDialog(cvDialog)} class={row}>cv</button>
				<button type="button" onclick={() => openDialog(impactDialog)} class={row}>impact</button>
				<button type="button" onclick={() => openDialog(givingDialog)} class={row}>giving</button>
			</div>
			<div class="border-t border-white/10 p-1.5 dark:border-black/10">
				<button type="button" onclick={toggleDarkScheme} aria-pressed={isDark} class="{row} justify-between">
					<span>dark mode</span>
					<span class="opacity-60">{isDark ? 'on' : 'off'}</span>
				</button>
			</div>
		</nav>
	</div>
</div>

<ImpactDialog bind:this={impactDialog} />
<GivingDialog bind:this={givingDialog} />
<CvDialog bind:this={cvDialog} />
