<script lang="ts">
	let { onclose }: { onclose?: () => void } = $props();

	const EMAIL = 'liam@awaio.com';
	const services = ['Websites', 'Product design', 'Brand', 'Apps, design and code'];

	let dialog: HTMLDialogElement;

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
	aria-labelledby="about-title"
	class="m-auto w-[calc(100%-2rem)] max-w-[25.5rem] overflow-visible bg-transparent p-0 text-black backdrop:bg-white/60 backdrop:backdrop-blur-xl dark:text-white dark:backdrop:bg-[#1a1a1a]/70"
>
	<div class="rounded-[28px] bg-white px-6 py-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] dark:bg-neutral-900">
		<h2 id="about-title">Hey there,</h2>
		<p class="mt-5 text-neutral-500 dark:text-neutral-400">
			i'm liam, a designer at awaio in jönköping. i do websites, apps, brands and other digital
			design stuff.
		</p>
		<p class="mt-4 text-neutral-500 dark:text-neutral-400">
			lately i build a lot of my own apps too: a mail app for the mac, an issue tracker and a
			climbing log.
		</p>

		<h3 class="mt-10">What I do</h3>
		<ol class="mt-4 border-t border-black/10 dark:border-white/10">
			{#each services as service, i (service)}
				<li class="flex justify-between gap-6 border-b border-black/10 py-4 dark:border-white/10">
					<span>{i + 1}.</span>
					<span>{service}</span>
				</li>
			{/each}
		</ol>

		<h3 class="mt-10">Contact</h3>
		<a
			href="mailto:{EMAIL}"
			class="text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
			>{EMAIL}</a
		>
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
