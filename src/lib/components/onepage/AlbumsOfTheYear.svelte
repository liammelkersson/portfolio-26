<script lang="ts">
	import { albumsOfTheYear, ALBUMS_OF_THE_YEAR_UPDATED_ON } from '$lib/data/albumsOfTheYear';
	import OnePageSection from './OnePageSection.svelte';
	import MoreLink from './MoreLink.svelte';
	import MediaCarousel from './MediaCarousel.svelte';
	import MediaCover from './MediaCover.svelte';

	const SPOTIFY_PROFILE_URL = 'https://open.spotify.com/user/liammelkersson';
</script>

<OnePageSection title="Albums of the year" updatedOn={ALBUMS_OF_THE_YEAR_UPDATED_ON}>
	{#snippet action()}
		<MoreLink href={SPOTIFY_PROFILE_URL} label="spotify" icon="/icons/spotify.svg" />
	{/snippet}
	<MediaCarousel label="Albums of the year playlists">
		{#each albumsOfTheYear as playlist (playlist.year)}
			<li>
				<a href={playlist.url} target="_blank" rel="noopener noreferrer" class="group block">
					<MediaCover
						src={playlist.coverUrl}
						alt="Albums of the year {playlist.year} playlist cover"
						fallbackTitle={String(playlist.year)}
						square
					/>
					<p class="mt-3 leading-snug">{playlist.year}</p>
					<p class="text-neutral-500 dark:text-neutral-400">Playlist</p>
				</a>
			</li>
		{/each}
	</MediaCarousel>
</OnePageSection>
