<script lang="ts">
	import ThemeIconToggle from './ThemeIconToggle.svelte';
	import ImpactDialog from './ImpactDialog.svelte';
	import GivingDialog from './GivingDialog.svelte';

	let impactDialog: ImpactDialog;
	let givingDialog: GivingDialog;

	export function openImpact() {
		impactDialog.open();
	}

	const item =
		'flex h-10 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:text-black dark:hover:text-white';
	const current = 'text-black dark:text-white';
	const idle = 'text-neutral-400 dark:text-neutral-500';
</script>

<nav
	aria-label="Main"
	class="fixed top-5 left-1/2 z-40 flex -translate-x-1/2 items-center rounded-full bg-[#f5f5f5]/80 px-1.5 py-1 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.15)] backdrop-blur-xl dark:bg-neutral-800/80"
>
	<a href="/" aria-label="Work" aria-current="page" class="{item} {current}">
		<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class="h-4.5 w-4.5">
			<path fill="currentColor" d="M9.924 2.108C9.564 1.998 9.184 2 8.806 2h-.449C7.273 2 6.4 2 5.691 2.058c-.728.06-1.369.185-1.961.487A5 5 0 0 0 1.545 4.73c-.302.593-.428 1.233-.487 1.962C1 7.399 1 8.274 1 9.357v5.286c0 1.084 0 1.958.058 2.666.06.729.185 1.369.487 1.961a5 5 0 0 0 2.185 2.185c.592.302 1.233.428 1.961.487C6.4 22 7.273 22 8.357 22h7.286c1.084 0 1.958 0 2.666-.058.729-.06 1.369-.185 1.961-.487a5 5 0 0 0 2.185-2.185c.302-.592.428-1.232.487-1.961C23 16.6 23 15.727 23 14.643v-2.286c0-1.083 0-1.958-.058-2.665-.06-.73-.185-1.37-.487-1.962a5 5 0 0 0-2.185-2.185c-.592-.302-1.232-.427-1.961-.487C17.6 5 16.727 5 15.643 5h-2.359c-.531 0-.589-.01-.626-.021a.5.5 0 0 1-.173-.093c-.03-.024-.07-.067-.365-.51l-.575-.862-.05-.075c-.21-.314-.42-.631-.71-.87a2.5 2.5 0 0 0-.861-.46Z" />
		</svg>
	</a>

	<span aria-hidden="true" class="mx-1.5 h-4 w-px bg-black/10 dark:bg-white/15"></span>

	<span class="{item} {idle} [&>button]:opacity-100"><ThemeIconToggle /></span>
	<button type="button" onclick={() => impactDialog.open()} aria-label="Sustainability" class="{item} {idle}">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
			<path d="M2.85 12h18.3m-18.3 0A9.15 9.15 0 0 0 12 21.15M2.85 12A9.15 9.15 0 0 1 12 2.85M21.15 12A9.15 9.15 0 0 1 12 21.15M21.15 12A9.15 9.15 0 0 0 12 2.85m0 0A14 14 0 0 1 15.66 12 14 14 0 0 1 12 21.15m0-18.3A14 14 0 0 0 8.34 12 14 14 0 0 0 12 21.15" />
		</svg>
	</button>
	<button type="button" onclick={() => givingDialog.open()} aria-label="Giving" class="{item} {idle}">
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4.5 w-4.5">
			<path d="M12 21c1 0 10-5.023 10-12.056 0-5.437-6.837-8.282-10-3.517C8.832.653 2 3.502 2 8.944 2 15.977 11 21 12 21Z" />
		</svg>
	</button>
</nav>

<ImpactDialog bind:this={impactDialog} />
<GivingDialog bind:this={givingDialog} />
