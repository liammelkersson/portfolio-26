<script lang="ts">
	import ThemeIconToggle from './ThemeIconToggle.svelte';

	let { aboutOpen, onAbout }: { aboutOpen: boolean; onAbout: () => void } = $props();

	const base =
		'flex h-10 w-14 cursor-pointer items-center justify-center rounded-full transition-colors duration-200';
	const active = 'bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.08)] dark:bg-neutral-700 dark:text-white';
	const idle = 'text-neutral-400 hover:text-black dark:text-neutral-500 dark:hover:text-white';
</script>

<nav
	aria-label="Main"
	class="fixed top-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#f5f5f5]/80 p-1 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl dark:bg-neutral-800/80"
>
	<a href="/" aria-label="Work" aria-current={aboutOpen ? undefined : 'page'} class="{base} {aboutOpen ? idle : active}">
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-4.5 w-4.5">
			<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h3.6a2 2 0 0 1 1.4.6L12 6h6.5A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
		</svg>
	</a>
	<button type="button" onclick={onAbout} aria-label="About" aria-expanded={aboutOpen} class="{base} {aboutOpen ? active : idle}">
		<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-4.5 w-4.5">
			<circle cx="12" cy="8" r="4" />
			<path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z" />
		</svg>
	</button>
	<span class="{base} {idle}"><ThemeIconToggle /></span>
</nav>
