# Article Publishing Checklist

Complete all applicable checks before publishing an article
on TheAgenticGuru.

## 1. Content Quality

- [ ] Article follows the standard article template.
- [ ] Technical information is accurate.
- [ ] Learning objectives are clearly defined.
- [ ] Code examples are tested.
- [ ] Content is original or appropriately attributed.
- [ ] References are provided where applicable.
- [ ] No confidential or proprietary information is included.

## 2. Article Metadata

- [ ] Article has a clear and unique title.
- [ ] Article has a meaningful description.
- [ ] All author IDs exist in `data/authors.yml`.
- [ ] Topic ID exists in `data/topics.yml`.
- [ ] Difficulty ID exists in `data/difficulties.yml`.
- [ ] Publication date follows YYYY-MM-DD format.
- [ ] Relevant tags are included.
- [ ] Article discussions are enabled using `comments: true`.
- [ ] All placeholder metadata has been replaced.

## 3. Author Attribution

- [ ] Author name and avatar render correctly.
- [ ] Author role renders correctly, if provided.
- [ ] GitHub and LinkedIn links work, if provided.
- [ ] Author profile page exists.
- [ ] Explore author profile link opens the correct page.
- [ ] Publication date renders correctly.
- [ ] Topic and difficulty badges render correctly.
- [ ] No duplicate manual author or difficulty information.

## 4. Contributor Recognition

- [ ] Article appears on the correct author profile.
- [ ] Article title links to the correct article.
- [ ] Published article count is updated correctly.
- [ ] Topic distribution reflects the contribution.
- [ ] Achievement progress reflects the contribution.
- [ ] Next achievement progress is calculated correctly.
- [ ] Article header displays correct contributor statistics.
- [ ] All co-authors receive attribution, if applicable.

## 5. Article Comments and Discussions

- [ ] Discussion section renders in production configuration.
- [ ] Giscus loads only after clicking Load discussion.
- [ ] Discussion is associated with the correct article.

## 6. SEO and Discoverability

- [ ] Filename and URL are descriptive.
- [ ] Heading hierarchy is consistent.
- [ ] Relevant internal links are included.
- [ ] Images have descriptive alternative text.
- [ ] Content avoids unnecessary keyword stuffing.
- [ ] Article is discoverable through website search.

## 7. User Experience

- [ ] Article header renders correctly in light mode.
- [ ] Article header renders correctly in dark mode.
- [ ] Article layout is responsive on mobile devices.
- [ ] Images, diagrams and code blocks render correctly.
- [ ] Author links are accessible and usable.

## 8. Technical Validation

- [ ] Article is included in the appropriate navigation.
- [ ] Markdown renders correctly.
- [ ] Internal and external links are verified.
- [ ] Development build passes in strict mode.
- [ ] Production build passes in strict mode.
- [ ] Required CI checks pass.
- [ ] Pull request has been reviewed and approved.

## 9. Post-Publication

- [ ] Published article is accessible.
- [ ] Article appears on the author's published articles page.
- [ ] Contributor statistics and achievements are updated.
- [ ] Giscus discussion section works in production.
- [ ] Article appears in sitemap.xml.
- [ ] URL inspected in Google Search Console.
- [ ] Indexing requested if appropriate.