export interface Movie {
	title: string;
	year: number;
	/** IMDb rating, 1–10 */
	rating: number;
	imdbId: string;
	/** Fetched with `node --env-file=.env scripts/fetch-media.js movie <imdbId>` */
	posterUrl?: string;
}

export const IMDB_RATINGS_URL = 'https://www.imdb.com/user/p.m5offwgsw6skfk2i24rwgspupi/ratings/';

/** ISO date, YYYY-MM-DD — bump when the list changes */
export const MOVIES_UPDATED_ON = '2027-01-01';

const RECENT_MOVIE_COUNT = 10;

/** Newest rating first */
export const movies: Movie[] = [
	{
		title: 'Club Kid',
		year: 2026,
		rating: 9,
		imdbId: 'tt38058097',
		posterUrl: '/movies/tt38058097.webp'
	},
	{
		title: 'BlacKkKlansman',
		year: 2018,
		rating: 7,
		imdbId: 'tt7349662',
		posterUrl: '/movies/tt7349662.webp'
	},
	{
		title: 'A Clockwork Orange',
		year: 1971,
		rating: 6,
		imdbId: 'tt0066921',
		posterUrl: '/movies/tt0066921.webp'
	},
	{
		title: 'Coherence',
		year: 2013,
		rating: 5,
		imdbId: 'tt2866360',
		posterUrl: '/movies/tt2866360.webp'
	},
	{
		title: 'The Stranger',
		year: 2025,
		rating: 5,
		imdbId: 'tt36243564',
		posterUrl: '/movies/tt36243564.webp'
	},
	{
		title: 'Dune: Part Three',
		year: 2026,
		rating: 5,
		imdbId: 'tt31378509',
		posterUrl: '/movies/tt31378509.webp'
	},
	{
		title: 'Jean-Michel Basquiat',
		year: 2026,
		rating: 7,
		imdbId: 'tt36957857',
		posterUrl: '/movies/tt36957857.webp'
	},
	{
		title: 'Blood Diamond',
		year: 2006,
		rating: 8,
		imdbId: 'tt0450259',
		posterUrl: '/movies/tt0450259.webp'
	},
	{
		title: "One Flew Over the Cuckoo's Nest",
		year: 1975,
		rating: 8,
		imdbId: 'tt0073486',
		posterUrl: '/movies/tt0073486.webp'
	},
	{
		title: 'Oldboy',
		year: 2003,
		rating: 10,
		imdbId: 'tt0364569',
		posterUrl: '/movies/tt0364569.webp'
	},
	{
		title: 'Your Name.',
		year: 2016,
		rating: 7,
		imdbId: 'tt5311514',
		posterUrl: '/movies/tt5311514.webp'
	},
	{
		title: 'You Can See Everything',
		year: 2026,
		rating: 8,
		imdbId: 'tt45368240',
		posterUrl: '/movies/tt45368240.webp'
	},
	{
		title: 'Primetime',
		year: 2026,
		rating: 6,
		imdbId: 'tt34206385',
		posterUrl: '/movies/tt34206385.webp'
	},
	{
		title: 'Requiem for a Dream',
		year: 2000,
		rating: 9,
		imdbId: 'tt0180093',
		posterUrl: '/movies/tt0180093.webp'
	},
	{
		title: 'Saving Private Ryan',
		year: 1998,
		rating: 6,
		imdbId: 'tt0120815',
		posterUrl: '/movies/tt0120815.webp'
	},
	{
		title: 'In His Own Words: XXXTENTACION',
		year: 2022,
		rating: 7,
		imdbId: 'tt23565800',
		posterUrl: '/movies/tt23565800.webp'
	},
	{
		title: 'Into the Wild',
		year: 2007,
		rating: 7,
		imdbId: 'tt0758758',
		posterUrl: '/movies/tt0758758.webp'
	},
	{
		title: 'Her',
		year: 2013,
		rating: 8,
		imdbId: 'tt1798709',
		posterUrl: '/movies/tt1798709.webp'
	},
	{
		title: 'The Hateful Eight',
		year: 2015,
		rating: 6,
		imdbId: 'tt3460252',
		posterUrl: '/movies/tt3460252.webp'
	},
	{
		title: 'Manchester by the Sea',
		year: 2016,
		rating: 8,
		imdbId: 'tt4034228',
		posterUrl: '/movies/tt4034228.webp'
	},
	{
		title: 'Eternal Sunshine of the Spotless Mind',
		year: 2004,
		rating: 8,
		imdbId: 'tt0338013',
		posterUrl: '/movies/tt0338013.webp'
	},
	{
		title: 'Memento',
		year: 2000,
		rating: 8,
		imdbId: 'tt0209144',
		posterUrl: '/movies/tt0209144.webp'
	},
	{
		title: 'The Brutalist',
		year: 2024,
		rating: 5,
		imdbId: 'tt8999762',
		posterUrl: '/movies/tt8999762.webp'
	},
	{
		title: 'The Prestige',
		year: 2006,
		rating: 7,
		imdbId: 'tt0482571',
		posterUrl: '/movies/tt0482571.webp'
	},
	{
		title: 'A Complete Unknown',
		year: 2024,
		rating: 6,
		imdbId: 'tt11563598',
		posterUrl: '/movies/tt11563598.webp'
	},
	{
		title: 'Little Women',
		year: 2019,
		rating: 6,
		imdbId: 'tt3281548',
		posterUrl: '/movies/tt3281548.webp'
	},
	{
		title: 'Unabomber',
		year: 2026,
		rating: 3,
		imdbId: 'tt6933238',
		posterUrl: '/movies/tt6933238.webp'
	},
	{
		title: 'The Departed',
		year: 2006,
		rating: 7,
		imdbId: 'tt0407887',
		posterUrl: '/movies/tt0407887.webp'
	},
	{
		title: 'Prisoners',
		year: 2013,
		rating: 7,
		imdbId: 'tt1392214',
		posterUrl: '/movies/tt1392214.webp'
	},
	{
		title: 'Beautiful Boy',
		year: 2018,
		rating: 6,
		imdbId: 'tt1226837',
		posterUrl: '/movies/tt1226837.webp'
	},
	{
		title: 'Killers of the Flower Moon',
		year: 2023,
		rating: 5,
		imdbId: 'tt5537002',
		posterUrl: '/movies/tt5537002.webp'
	},
	{
		title: 'The King’s Speech',
		year: 2010,
		rating: 7,
		imdbId: 'tt1504320',
		posterUrl: '/movies/tt1504320.webp'
	},
	{
		title: 'The Fighter',
		year: 2010,
		rating: 7,
		imdbId: 'tt0964517',
		posterUrl: '/movies/tt0964517.webp'
	},
	{
		title: 'Parasite',
		year: 2019,
		rating: 6,
		imdbId: 'tt6751668',
		posterUrl: '/movies/tt6751668.webp'
	},
	{
		title: 'Black Swan',
		year: 2010,
		rating: 6,
		imdbId: 'tt0947798',
		posterUrl: '/movies/tt0947798.webp'
	},
	{
		title: 'The Grand Budapest Hotel',
		year: 2014,
		rating: 7,
		imdbId: 'tt2278388',
		posterUrl: '/movies/tt2278388.webp'
	},
	{
		title: 'Trainspotting',
		year: 1996,
		rating: 8,
		imdbId: 'tt0117951',
		posterUrl: '/movies/tt0117951.webp'
	},
	{
		title: 'The Revenant',
		year: 2015,
		rating: 8,
		imdbId: 'tt1663202',
		posterUrl: '/movies/tt1663202.webp'
	},
	{
		title: 'The Drama',
		year: 2026,
		rating: 6,
		imdbId: 'tt33071426',
		posterUrl: '/movies/tt33071426.webp'
	},
	{
		title: 'Neon Genesis Evangelion: The End of Evangelion',
		year: 1997,
		rating: 5,
		imdbId: 'tt0169858',
		posterUrl: '/movies/tt0169858.webp'
	}
];

export function recentlyRatedMovies(list: Movie[]): Movie[] {
	return list.slice(0, RECENT_MOVIE_COUNT);
}
