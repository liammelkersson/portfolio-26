<script lang="ts">
	import { work } from '$lib/data/work';
</script>

<section aria-label="Work" class="pb-16">
	<ul
		class="flex snap-x snap-mandatory gap-5 overflow-x-auto pr-6 pb-2 pl-[max(1.5rem,calc((100vw-22.5rem)/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
		style="scroll-padding-left: max(1.5rem, calc((100vw - 22.5rem) / 2));"
	>
		{#each work as item (item.slug)}
			<li class="w-[78vw] max-w-[420px] shrink-0 snap-start sm:w-[420px]">
				<a href="/work/{item.slug}" class="group block">
					<div class="aspect-[420/460] overflow-hidden rounded-[28px] bg-[#f8f8f8] dark:bg-neutral-800">
						<img
							src={item.tiles[0].src}
							alt={item.tiles[0].alt}
							width="1280"
							height="1402"
							loading="lazy"
							class="dark:hidden h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
						/>
						<img
							src={item.tiles[0].srcDark}
							alt={item.tiles[0].alt}
							width="1280"
							height="1402"
							loading="lazy"
							class="hidden dark:block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
						/>
					</div>
					<p class="mt-4">{item.title}</p>
					<p class="text-neutral-500 dark:text-neutral-400">{item.meta}</p>
				</a>
			</li>
		{/each}
	</ul>
</section>
