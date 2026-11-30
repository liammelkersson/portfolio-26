<script lang="ts">
	import {
		IMDB_RATINGS_URL,
		MOVIES_UPDATED_ON,
		movies,
		recentlyRatedMovies
	} from '$lib/data/movies';
	import OnePageSection from './OnePageSection.svelte';
	import MoreLink from './MoreLink.svelte';
	import MediaCarousel from './MediaCarousel.svelte';
	import MediaCover from './MediaCover.svelte';

	const recentMovies = recentlyRatedMovies(movies);
</script>

<OnePageSection title="Recent movies" updatedOn={MOVIES_UPDATED_ON}>
	{#snippet action()}
		<MoreLink href={IMDB_RATINGS_URL} label="imdb" icon="/icons/imdb-badge.webp" />
	{/snippet}
	<MediaCarousel label="Recent movies">
		{#each recentMovies as movie (movie.imdbId)}
			<li>
				<a
					href="https://www.imdb.com/title/{movie.imdbId}/"
					target="_blank"
					rel="noopener noreferrer"
					class="group block"
				>
					<MediaCover src={movie.posterUrl} alt="{movie.title} poster" fallbackTitle={movie.title} />
					<p class="mt-3 leading-snug">{movie.title}</p>
					<p class="text-neutral-500 dark:text-neutral-400">{movie.year} · ★ {movie.rating}</p>
				</a>
			</li>
		{/each}
	</MediaCarousel>
</OnePageSection>
