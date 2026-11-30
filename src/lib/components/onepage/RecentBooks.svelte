<script lang="ts">
	import {
		recentBooks,
		readingList,
		READING_LIST_UPDATED_ON,
		type Book
	} from '$lib/data/readingList';
	import OnePageSection from './OnePageSection.svelte';
	import MoreLink from './MoreLink.svelte';
	import MediaCarousel from './MediaCarousel.svelte';
	import MediaCover from './MediaCover.svelte';

	const MARGINS_PROFILE_URL = 'https://margins.app/u/89b2e8838d1248fdacf0d1ebb7b1db1d';

	const books = recentBooks(readingList);

	function isBeingRead(book: Book) {
		return readingList.current.includes(book);
	}
</script>

<OnePageSection title="Recent books" updatedOn={READING_LIST_UPDATED_ON}>
	{#snippet action()}
		<MoreLink href={MARGINS_PROFILE_URL} label="margins" icon="/icons/margins.webp" />
	{/snippet}
	<MediaCarousel label="Recent books">
		{#each books as book (book.title)}
			<li>
				<MediaCover src={book.coverUrl} alt="{book.title} cover" fallbackTitle={book.title}>
					{#snippet badge()}
						{#if isBeingRead(book)}
							<span
								class="absolute top-3 left-3 rounded-full bg-white px-2 py-0.5 text-[11px] text-black dark:bg-neutral-900 dark:text-white"
								>reading</span
							>
						{/if}
					{/snippet}
				</MediaCover>
				<p class="mt-3 leading-snug">{book.title}</p>
				<p class="text-neutral-500 dark:text-neutral-400">{book.author}</p>
			</li>
		{/each}
	</MediaCarousel>
</OnePageSection>
