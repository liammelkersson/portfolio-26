<script lang="ts">
	import { elsewhereLinks, mediaLinks } from '$lib/data/profileLinks';

	const EMAIL = 'liam@awaio.com';

	const linkGroups = [
		{ title: 'Media', links: mediaLinks },
		{ title: 'Elsewhere', links: elsewhereLinks }
	];

	let copied = $state(false);
	let hideTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(EMAIL);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(hideTimer);
		hideTimer = setTimeout(() => (copied = false), 1800);
	}

	function isTyping(target: EventTarget | null) {
		if (!(target instanceof HTMLElement)) return false;
		return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key.toLowerCase() !== 'c') return;
		if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
		if (isTyping(event.target)) return;
		if (window.getSelection()?.toString()) return;
		copyEmail();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<section aria-label="Contact" class="grid grid-cols-2 gap-x-6 gap-y-10 py-16 sm:grid-cols-4">
	<div class="col-span-2 sm:col-span-1">
		<h2>Contact</h2>
		<button
			type="button"
			onclick={copyEmail}
			class="cursor-pointer text-left text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
		>
			{EMAIL}
		</button>
		<p class="hidden text-neutral-500 sm:block dark:text-neutral-400">
			Press <kbd
				class="rounded-md border border-black/10 bg-[#f5f5f5] px-1.5 font-inter text-[13px] text-black dark:border-white/10 dark:bg-neutral-800 dark:text-white"
				>C</kbd
			> to copy
		</p>
	</div>
	<div class="col-span-2 sm:col-span-1">
		<h2>Location</h2>
		<p class="text-neutral-500 dark:text-neutral-400">Jönköping</p>
	</div>
	{#each linkGroups as group (group.title)}
		<div>
			<h2>{group.title}</h2>
			<ul>
				{#each group.links as link (link.label)}
					<li>
						<a
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							class="text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
							>{link.label}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</section>

<div
	role="status"
	aria-live="polite"
	class="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black px-4 py-2 text-[13px] text-white transition-all duration-200 dark:bg-white dark:text-black {copied
		? 'translate-y-0 opacity-100'
		: 'translate-y-2 opacity-0'}"
>
	{copied ? 'Email copied' : ''}
</div>
