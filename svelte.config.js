import adapter from '@sveltejs/adapter-static';

const config = {
  kit: {
    adapter: adapter({
      trailingSlash: 'always',
      pages: 'build',
      assets: 'build',
    }),
    paths: {
      base: 'https://brendareneeross.com'
    }
  }
};

export default config;