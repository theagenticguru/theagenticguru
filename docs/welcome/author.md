---
title: About Author
hide:
  - navigation
  - toc
---

<style>
.md-typeset .author-card {
  --heading: var(--tag-text-primary);
  --accent: var(--tag-accent);
  --divider: var(--tag-border);
  --surface: var(--tag-body-bg);
  --tint: color-mix(in srgb, var(--accent) 8%, var(--surface));
  background: var(--surface);
  color: var(--tag-text-secondary);
  border-radius: .8rem;
  padding: .8rem;
  font-size: .8rem;
}
[data-md-color-scheme="slate"] .author-card {
  --heading: var(--md-default-fg-color);
  --accent: var(--tag-logo-color-dark);
  --divider: var(--md-default-fg-color--lightest);
  --surface: var(--md-code-bg-color);
  color: var(--md-default-fg-color--light);
}
.author-card .author-intro {
  display: flex;
  gap: .8rem;
}
.author-card .author-avatar {
  flex: none;
  width: 4.4rem;
  height: 4.4rem;
  padding: 1.4rem;
  border-radius: 50%;
  background: var(--tint);
  color: var(--accent);
}
.author-card :is(h1, h2, strong) {
  margin: 0;
  color: var(--heading);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: normal;
}
.author-card p { margin: .2rem 0 0; }
.author-card .author-role {
  margin: 0 0 .2rem;
  font-size: .6rem;
  font-weight: 600;
  letter-spacing: .03em;
  color: var(--accent);
}
.author-card .author-mission,
.author-card .author-links,
.author-card .author-stats,
.author-card .author-interests { font-size: .7rem; }
.author-card .author-links {
  display: flex;
  gap: .8rem;
  margin-top: .1rem;
}
.author-card .author-links a {
  display: inline-flex;
  align-items: center;
  gap: .2rem;
  color: var(--accent);
  font-weight: 500;
}
.author-card .author-links a:hover { text-decoration: underline; }
.author-card .author-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: .6rem;
  margin: 1.2rem 0;
  padding: 1rem 0;
  border-block: 1px solid var(--divider);
  color: var(--md-default-fg-color--light);
}
.author-card strong { display: block; }
.author-card h2 { font-size: .9rem; margin: 1rem 0 .8rem; }
.author-card .author-interests {
  display: flex;
  flex-wrap: wrap;
  gap: .4rem;
  margin: 0;
  list-style: none;
}
.author-card .author-interests > span {
  flex: 0 0 auto;
  margin: 0;
  padding: .33rem .4rem;
  border-radius: .4rem;
  background: var(--tint);
  color: var(--accent);
}
@media (max-width: 36em) {
  .author-card .author-intro { flex-direction: column; }
  .author-card .author-stats { grid-template-columns: 1fr; }
}
</style>

<div class="author-card">
  <div class="author-intro">
    <svg class="author-avatar" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="12" cy="7" r="4"/>
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>
    </svg>
    <div>
      <p class="author-role">AUTHOR &amp; MAINTAINER</p>
      <h1>Arpan Saini</h1>
      <p>Data Science &amp; AI Professional</p>
      <p class="author-mission">Building open educational resources for the next generation of AI engineers.</p>
      <div class="author-links">
        <a href="https://github.com/arpansaini21" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 22v-4c0-1 .3-1.6 1-2-4.5-.5-7-2.5-7-7 0-1.5.5-2.6 1.5-3.6C4 4 4.2 2.8 4.6 2c1.6 0 3 .8 4 1.5a13 13 0 0 1 6.8 0C16.4 2.8 17.8 2 19.4 2c.4.8.6 2 .1 3.4C20.5 6.4 21 7.5 21 9c0 4.5-2.5 6.5-7 7 .7.4 1 1 1 2v4M9 19c-6 2-4-3-7-3"/>
          </svg>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/arpan-saini-343a7243" target="_blank" rel="noopener noreferrer" aria-label="Arpan Saini on LinkedIn">
          <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="4" cy="4" r="2"/>
            <path d="M2 9h4v13H2zM10 9h4v2a4 4 0 0 1 8 2v9h-4v-7a2 2 0 0 0-4 0v7h-4z"/>
          </svg>
          LinkedIn
        </a>
      </div>
    </div>
  </div>
  <div class="author-stats">
    <div><strong>14+</strong>Years of professional experience</div>
    <div><strong>AI &amp; ML</strong>Professional expertise</div>
    <div><strong>100%</strong>Commitment to free learning</div>
  </div>
  <h2>Why I started TheAgenticGuru</h2>
  <p>I started TheAgenticGuru to bridge the gap between theoretical knowledge, practical AI engineering and technical interview preparation.</p>
  <h2>Areas of interest</h2>
  <div class="author-interests" role="list">
    <span role="listitem">Agentic AI</span>
    <span role="listitem">Machine Learning</span>
    <span role="listitem">AI Engineering</span>
    <span role="listitem">System Design</span>
    <span role="listitem">Python</span>
    <span role="listitem">AI Architecture</span>
  </div>
</div>

TheAgenticGuru is an independent, community-driven educational initiative created and maintained by Arpan Saini. All resources are freely accessible. The content reflects my personal learning and experience. It does not represent the views of any employer or affiliated organization.
