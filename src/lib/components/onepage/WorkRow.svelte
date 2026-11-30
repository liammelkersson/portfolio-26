<script lang="ts">
	import { work } from '$lib/data/work';
</script>

<section aria-label="Work" class="py-16">
	<ul
		class="flex snap-x snap-mandatory gap-5 overflow-x-auto pr-6 pb-2 pl-[max(1.5rem,calc((100vw-40rem)/2+1.5rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
		style="scroll-padding-left: max(1.5rem, calc((100vw - 40rem) / 2 + 1.5rem));"
	>
		{#each work as item (item.title)}
			<li class="w-[78vw] max-w-[420px] shrink-0 snap-start sm:w-[420px]">
				{#snippet card()}
					<div class="aspect-[420/460] overflow-hidden rounded-[28px] bg-[#f5f5f5] dark:bg-neutral-800">
						<img
							src={item.cover}
							alt={item.coverAlt}
							width="840"
							height="920"
							loading="lazy"
							class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
						/>
					</div>
					<p class="mt-4">{item.title}</p>
					<p class="text-neutral-500 dark:text-neutral-400">{item.meta}</p>
				{/snippet}
				{#if item.href}
					<a href={item.href} target="_blank" rel="noopener noreferrer" class="group block">
						{@render card()}
					</a>
				{:else}
					<div class="group">{@render card()}</div>
				{/if}
			</li>
		{/each}
	</ul>
</section>
