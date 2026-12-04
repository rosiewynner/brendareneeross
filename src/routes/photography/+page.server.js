import { getPhotos } from '$lib/server/posts';

export function load() {
	return {
		photos: getPhotos()
	};
}
