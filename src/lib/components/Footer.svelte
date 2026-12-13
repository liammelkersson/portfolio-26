<script lang="ts">
	import { reveal } from '$lib/attachments/reveal';
	import CarbonBadge from '$lib/components/CarbonBadge.svelte';

	let { onOpenImpact }: { onOpenImpact: () => void } = $props();

	const year = new Date().getFullYear();
</script>

<footer {@attach reveal()} class="flex w-full flex-col items-start gap-3 px-6 pb-12">
	<CarbonBadge {onOpenImpact} />
	<div class="flex items-center gap-4 text-sm whitespace-nowrap text-neutral-500 dark:text-neutral-400">
		<p>©{year} Liam Melkersson</p>
		<p>111 ♡ 222</p>
	</div>
</footer>
