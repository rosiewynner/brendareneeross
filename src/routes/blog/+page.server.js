import { getPosts } from '$lib/server/posts';

export const prerender = true;

export function load() {
	let posts = getPosts();
	let filteredPosts = posts.filter((post) => post.tags.includes('Blog'));

	return { posts: filteredPosts, pageTitle: 'Blog' };
}
