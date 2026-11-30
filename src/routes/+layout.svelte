<script lang="ts">
	import '../app.css';
	import { browser } from '$app/environment';
	import { trackVisit } from '$lib/impact/visitTracking';

	let { children } = $props();

	$effect(() => {
		if (browser) trackVisit();
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="icon" href="/favicon.png" type="image/png" sizes="96x96" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</svelte:head>

<div class="min-h-screen font-sans text-black antialiased dark:text-white">
	{@render children()}
</div>
