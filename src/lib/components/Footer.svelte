<script lang="ts">
	import { reveal } from '$lib/attachments/reveal';
	import CarbonBadge from '$lib/components/CarbonBadge.svelte';

	let { onOpenImpact }: { onOpenImpact: () => void } = $props();

	const year = new Date().getFullYear();
</script>

<footer
	{@attach reveal()}
	class="flex w-full flex-wrap items-center gap-x-4 gap-y-2 px-6 pb-12 text-sm whitespace-nowrap text-neutral-500 sm:w-max dark:text-neutral-400"
>
	<CarbonBadge {onOpenImpact} />
	<p>©{year} Liam Melkersson</p>
	<p style="font-family: 'Times New Roman', Times, serif">
		111 <span style="font-family: -apple-system, 'SF Pro Text', 'Helvetica Neue', sans-serif">♡</span> 222
	</p>
</footer>
