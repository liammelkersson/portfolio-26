<script lang="ts">
	let dialog: HTMLDialogElement;

	const charities = [
		{
			name: 'Hjärnfonden',
			note: 'brain research in sweden',
			href: 'https://www.hjarnfonden.se'
		},
		{
			name: 'Animal Charity Evaluators',
			note: 'finds the animal charities that do the most good',
			href: 'https://animalcharityevaluators.org'
		}
	];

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
	aria-labelledby="giving-title"
	class="m-auto w-[calc(100%-2rem)] max-w-[25.5rem] overflow-visible bg-transparent p-0 text-black backdrop:bg-white/60 backdrop:backdrop-blur-xl dark:text-white dark:backdrop:bg-[#1a1a1a]/70"
>
	<div class="rounded-[28px] bg-white px-6 py-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] dark:bg-neutral-900">
		<h2 id="giving-title">Giving</h2>
		<p class="mt-5 text-neutral-500 dark:text-neutral-400">
			i've signed the giving 1% to humanity pledge, so at least 1% of what i earn goes to charity.
		</p>

		<h3 class="mt-10">Charities i support</h3>
		<ul class="mt-4 border-t border-black/10 dark:border-white/10">
			{#each charities as charity (charity.name)}
				<li class="border-b border-black/10 py-4 dark:border-white/10">
					<a
						href={charity.href}
						target="_blank"
						rel="noopener noreferrer"
						class="group flex justify-between gap-6"
					>
						<span>
							{charity.name}
							<span class="block text-neutral-500 dark:text-neutral-400">{charity.note}</span>
						</span>
						<span
							class="text-neutral-500 transition-colors group-hover:text-black dark:text-neutral-400 dark:group-hover:text-white"
							>↗</span
						>
					</a>
				</li>
			{/each}
		</ul>
	</div>
	<button
		type="button"
		onclick={() => dialog.close()}
		aria-label="Close"
		class="mx-auto mt-5 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-500 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] transition-colors hover:text-black dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-white"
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
