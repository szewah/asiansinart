# Maintaining the episode archive

The source of truth is still the root `episodes.js` file. To add or update an episode:

1. Edit `episodes.js` using the existing format.
2. Run from the repository root: `node scripts/generate-episode-pages.cjs`.
3. Review the changes and commit the updated data, generated episode pages, archive index and sitemap together.

The generated pages use stable numbered episode IDs: `/episodes/ep-27/`, for example. Bonus episodes remain available in the homepage's existing episode browser; they are not given standalone pages or listed in the archive sitemap. Don't change the number of an already-published interview. The URLs do not depend on spellings of guests' names or episode titles.

The generator writes static HTML using only the episode data already present, preserving descriptions, guest names, topics, dates and existing platform links. Where available, chapters and related links are included; it does not create transcripts or missing platform links. It also regenerates `episodes/index.html` and `sitemap.xml`. If an episode is intentionally withdrawn, remove its corresponding old generated directory and update the sitemap.

No build server or extra npm dependencies are required. The generated HTML can be served by the existing GitHub Pages site.
