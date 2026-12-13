<script lang="ts">
	import ThemeIconToggle from './ThemeIconToggle.svelte';
	import ImpactDialog from './ImpactDialog.svelte';
	import GivingDialog from './GivingDialog.svelte';
	import CvDialog from './CvDialog.svelte';

	let impactDialog: ImpactDialog;
	let givingDialog: GivingDialog;
	let cvDialog: CvDialog;

	export function openImpact() {
		impactDialog.open();
	}

	const link =
		'cursor-pointer text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white';
</script>

<nav aria-label="Main" class="flex items-center gap-4">
	<button type="button" onclick={() => cvDialog.open()} class={link}>cv</button>
	<button type="button" onclick={openImpact} class={link}>impact</button>
	<button type="button" onclick={() => givingDialog.open()} class={link}>giving</button>
	<span class="-mr-1 flex {link}"><ThemeIconToggle /></span>
</nav>

<ImpactDialog bind:this={impactDialog} />
<GivingDialog bind:this={givingDialog} />
<CvDialog bind:this={cvDialog} />
