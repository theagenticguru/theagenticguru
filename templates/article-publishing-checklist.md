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

## Article Sharing

- [ ] LinkedIn sharing opens the correct article URL.
- [ ] WhatsApp sharing includes the article title and URL.
- [ ] Copy link copies the public article URL.
- [ ] Copy confirmation displays correctly.
- [ ] Sharing actions work from the article header.
- [ ] Sharing actions work from the author profile.
- [ ] Sharing icons render correctly in light and dark modes.
- [ ] Sharing controls are usable on mobile devices.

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

### Article Header

- [ ] Article header renders correctly in light and dark themes.
- [ ] Estimated reading time is generated automatically.
- [ ] Author profile and social links work correctly.
- [ ] LinkedIn, WhatsApp and copy-link sharing work correctly.

### Learning Experience

- [ ] Learn, Code, Interview and Practice tabs render correctly.
- [ ] Content appears under the appropriate tab.
- [ ] Section headings and table of contents links work.
- [ ] References and further reading appear outside the tabs.
- [ ] No placeholder content remains.

### Visual Elements

- [ ] Tables follow centralized table styling.
- [ ] Mermaid diagrams render correctly, if included.
- [ ] Images load correctly, if included.
- [ ] Images include meaningful alternative text and attribution.
- [ ] Code blocks and expected outputs render correctly.

### Interview Questions

- [ ] Referenced interview question IDs exist.
- [ ] Questions and answers render dynamically.
- [ ] Questions are collapsed by default.
- [ ] Answers and code examples render on expansion.
- [ ] Interview content is not manually duplicated.

### Knowledge Checks

- [ ] Quiz questions are collapsible.
- [ ] Single-answer questions evaluate correctly.
- [ ] Multiple-answer questions evaluate correctly, if included.
- [ ] Correct and incorrect feedback appears appropriately.
- [ ] Answers and explanations are hidden before evaluation
      when JavaScript is enabled.

### Responsive Design

- [ ] Desktop layout is verified.
- [ ] Mobile layout is verified.
- [ ] Light and dark themes are verified.
- [ ] Interactive controls are keyboard accessible.
- [ ] No unintended horizontal overflow exists.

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