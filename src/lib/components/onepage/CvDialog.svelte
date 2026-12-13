<script lang="ts">
	import { cv } from '$lib/data/cv';

	let dialog: HTMLDialogElement;

	let { onclose }: { onclose?: () => void } = $props();

	export function open() {
		dialog.showModal();
	}

	function closeOnBackdropClick(event: MouseEvent) {
		if (event.target === dialog) dialog.close();
	}
</script>

<dialog
	bind:this={dialog}
	onclick={closeOnBackdropClick}
	onclose={() => onclose?.()}
	aria-labelledby="cv-title"
	class="group m-auto max-h-[calc(100dvh-10rem)] w-[calc(100%-2rem)] max-w-[25.5rem] overflow-y-auto rounded-[28px] bg-transparent p-0 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] text-black opacity-0 transition-[opacity,overlay,display] transition-discrete duration-200 ease-out backdrop:bg-white/60 backdrop:opacity-0 backdrop:backdrop-blur-xl backdrop:transition-[opacity,overlay,display] backdrop:transition-discrete backdrop:duration-200 open:opacity-100 open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none starting:open:opacity-0 starting:open:backdrop:opacity-0 dark:text-white dark:backdrop:bg-[#1a1a1a]/70"
>
	<div class="scale-95 rounded-[28px] bg-white px-6 py-7 transition-[scale] duration-200 ease-out group-open:scale-100 motion-reduce:transition-none starting:group-open:scale-95 dark:bg-neutral-900">
		<h2 id="cv-title">CV</h2>
		{#each cv as section (section.title)}
			<section class="mt-10 first-of-type:mt-6">
				<h3 class="text-neutral-500 dark:text-neutral-400">{section.title}</h3>
				<ul class="mt-4 space-y-5 border-t border-black/10 pt-5 dark:border-white/10">
					{#each section.entries as entry (entry.period + entry.title)}
						<li class="grid grid-cols-[5.5rem_1fr] gap-x-4">
							<p class="text-sm text-neutral-400 tabular-nums dark:text-neutral-500">{entry.period}</p>
							<div>
								<p>
									<img
										src={entry.icon}
										alt=""
										width="16"
										height="16"
										loading="lazy"
										class="mr-1.5 inline-block h-4 w-4 rounded-xs outline outline-black/10 align-[-2px] dark:outline-white/10"
									/>
									{entry.title}
									<span class="text-neutral-500 dark:text-neutral-400">
										·
										{#if entry.url}
											<a
												href={entry.url}
												target="_blank"
												rel="noopener noreferrer"
												class="transition-colors hover:text-black dark:hover:text-white">{entry.org}</a
											>
										{:else}
											{entry.org}
										{/if}
									</span>
								</p>
								{#if entry.description}
									<p class="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
										{entry.description}
									</p>
								{/if}
							</div>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
	<button
		type="button"
		onclick={() => dialog.close()}
		aria-label="Close"
		class="fixed top-5 left-1/2 z-50 flex h-[52px] w-[52px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-[#f8f8f8]/80 text-neutral-500 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-colors hover:text-black dark:bg-neutral-800/80 dark:text-neutral-400 dark:hover:text-white"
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
	</button>
</dialog>
