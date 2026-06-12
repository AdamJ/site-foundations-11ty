export default function (eleventyConfig) {
  // Watch targets
  eleventyConfig.addWatchTarget('./src/css/');

  // Pass through copy
  eleventyConfig.addPassthroughCopy('./src/assets/');
  eleventyConfig.addPassthroughCopy('./src/css/');

  // Collections
  eleventyConfig.addCollection('posts', collection => {
    return collection
      .getFilteredByGlob('./src/posts/**/*.md')
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  // Filters
  eleventyConfig.addFilter('readableDate', dateObj => {
    return new Date(dateObj).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  });

  eleventyConfig.addFilter('htmlDateString', dateObj => {
    return new Date(dateObj).toISOString().split('T')[0];
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      layouts: '_layouts',
    },
    templateFormats: ['njk', 'md', 'html'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    pathPrefix: '/',
  };
}
