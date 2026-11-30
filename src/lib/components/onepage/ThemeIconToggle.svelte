<script lang="ts">
	import type { Snippet } from 'svelte';
	import { applyDarkScheme, isDarkSchemeActive } from '$lib/theme/colorScheme';

	let isDark = $state(false);

	$effect(() => {
		isDark = isDarkSchemeActive();
	});

	function toggleDarkScheme() {
		isDark = !isDark;
		applyDarkScheme(isDark);
	}
</script>

<button
	type="button"
	onclick={toggleDarkScheme}
	aria-label="Dark mode"
	aria-pressed={isDark}
	class="cursor-pointer p-1 opacity-60 transition-opacity hover:opacity-100"
>
	<span class="relative block h-4.5 w-4.5">
		{#snippet schemeIcon(iconClass: string, content: Snippet)}
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				class="absolute inset-0 h-4.5 w-4.5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none {iconClass}"
			>
				{@render content()}
			</svg>
		{/snippet}
		{#snippet moon()}
			<path d="M21 11.966A6.5 6.5 0 1 1 12.035 3H12a9 9 0 1 0 9 9z" />
		{/snippet}
		{#snippet sun()}
			<path
				d="M12 23v-1m-7.778-2.222.707-.707M1 12h1m2.222-7.778.707.707M12 2V1m7.071 3.929.707-.707M22 12h1m-3.929 7.071.707.707M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
			/>
		{/snippet}
		{@render schemeIcon('dark:scale-50 dark:-rotate-90 dark:opacity-0', moon)}
		{@render schemeIcon('scale-50 rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100', sun)}
	</span>
</button>
