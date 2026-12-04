import { getPosts } from '$lib/server/posts';
import { slugToTag, tagToTitle } from '$lib/enum.js';

export function load({ params }) {
	let posts = getPosts();
	let filteredPosts = posts.filter((post) => post.tags.includes(slugToTag[params.tag]));

	return { posts: filteredPosts, pageTitle: tagToTitle[params.tag] };
}
