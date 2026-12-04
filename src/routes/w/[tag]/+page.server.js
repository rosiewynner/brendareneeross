import { getPosts } from '$lib/server/posts';
import { slugToTag, tagToTitle } from '$lib/enum.js';

export const entries = () => {
	return [
		{ tag: 'short-stories' },
		{ tag: 'poems' },
		{ tag: 'devotions' },
		{ tag: 'for-children' },
		{ tag: 'prayers' },
		{ tag: 'vignettes' }
	];
};

export const prerender = true;

export function load({ params }) {
	let posts = getPosts();
	let filteredPosts = posts.filter((post) => post.tags.includes(slugToTag[params.tag]));

	return { posts: filteredPosts, pageTitle: tagToTitle[params.tag] };
}
