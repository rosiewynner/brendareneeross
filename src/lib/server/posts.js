import matter from 'gray-matter';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const files = import.meta.glob('/content/posts/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

const photos = import.meta.glob('/content/photos/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

export function getPhotos() {
	return Object.entries(photos)
		.map(([path, raw]) => {
			const { data, content } = matter(raw);

			return {
				...data,
				slug: path.split('/').pop().replace(/\.md$/, ''),
				body: content
			};
		})
		.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPosts() {
	return Object.entries(files)
		.map(([path, raw]) => {
			const { data, content } = matter(raw);

			return {
				...data,
				slug: path.split('/').pop().replace(/\.md$/, ''),
				body: content
			};
		})
		.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPost(slug) {
	const post = getPosts().find((post) => post.slug === slug);

	if (!post) return null;

	return {
		...post,
		html: sanitizeHtml(marked.parse(post.body))
	};
}
