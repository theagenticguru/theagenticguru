# Changelog

All notable changes to TheAgenticGuru will be
documented in this file.

## [Unreleased]

### Added
- Introduced a dedicated newsletter subscription landing page with responsive design and light and dark theme support.
- Integrated Brevo for newsletter subscription managementm and double opt-in email verification.
- Configured an authenticated newsletter sender using the theagenticguru.com domain.
- Added a branded double opt-in confirmation email template.
- Added a dedicated subscription confirmation page with navigation to the Knowledge Library and Career Paths.
- Integrated Cloudflare Turnstile for protection against automated submissions and spam.
- Added newsletter discovery through the main website navigation.
- Introduced a centralized article registry for managing unique article identifiers and lifecycle states.
- Established a standardized, sequential ARTICLE-{sequence} identifier convention.
- Added a utility for generating the next available article ID.
- Added automated validation for duplicate IDs, duplicate paths, invalid identifiers, unregistered articles and metadata inconsistencies.
- Integrated article registry validation into development and production MkDocs builds.
- Added article ID badges to educational article headers.
- Published ARTICLE-2: Dependency Injection in Python — Build a Testable LLM Client.
- Added architecture diagrams demonstrating tight coupling, dependency injection, and isolated unit testing.
- Added hands-on tutorial instructions and source code repository links.
- Added tab-aware article table of contents.

### Changed

- Enhanced subscription form validation with user-friendly error and success messages.
- Updated the Privacy Policy to disclose newsletter data processing, consent management, and spam protection.
- Adopted a hybrid article metadata architecture with centralized identity management and article-specific Markdown front matter.
- Registered the existing Composition in Python article as ARTICLE-1.
- Redesigned article pages with a three-panel layout.
- Improved article navigation tabs with clearly identifiable interactive buttons.
- Enhanced section heading styling and table of contents readability.
- Improved active article highlighting in the navigation sidebar.

### Removed

- Removed unused test directory placeholders andtemporary newsletter prototype files.

### Fixed

- Resolved table of contents links pointing to inactive article tabs.
- Corrected inconsistent navigation item alignment when selecting articles.

## [1.0.0] - 2026-12-26
### Added
- Article discussions and comments powered by Giscus and GitHub Discussions.
- GitHub authentication and article reactions.
- Article-level discussion configuration.
- Light and dark theme support for discussions.
- Privacy-friendly, click-to-load discussion mechanism.
- Centralized author, topic, difficulty and achievement registries.
- Individual contributor profiles with social links and biographies.
- Searchable published articles table with metadata filters.
- Contributor analytics and topic distribution.
- Achievement system with progression tracking and next milestone.
- Author profile discovery link and contributor statistics in articles.
- Added LinkedIn, WhatsApp and copy-link sharing actions to article headers and contributor profiles.
- Introduced a reusable sharing component with dynamic public URLs, accessible controls and copy confirmation.
- Added responsive sharing controls with light and dark theme support.
- Introduced a dedicated GitHub feature request template with standardized acceptance criteria and contributor guidelines. (#42)
- Introduced four standardized article learning tabs: Learn, Code, Interview and Practice. (#44)
- Added automatic article reading time calculation.
- Added Mermaid diagrams and educational image support.
- Added dynamically rendered, collapsible interview questions.
- Added interactive single-answer and multiple-answer quizzes with immediate feedback.
- Introduced the Knowledge Library with six engineering domains. (#46)
- Added categorized Python Software Engineering concepts with collapsible sections.
- Added interactive knowledge search, section, difficulty and availability filters.
- Introduced centralized knowledge domain configuration and automatic article discovery.
- Added dynamic module publication coverage and latest article information.
- Introduced a centralized Career Paths registry and reusable career landing page templates. (#48)
- Added the AI Engineer roadmap with ordered learning modules, skill tags and dynamic path coverage.
- Added contextual career breadcrumbs, Back to Career Path navigation and the Switch Module dropdown.
- Added Material Design icons across career roles and learning modules.
- Added contextual article breadcrumbs and back-to-module navigation, preserving the selected career path across the complete learning journey. (#48)
  

### Changed
- Updated the Privacy Policy to disclose the discussion  integration.
- Restricted article discussions to the production configuration.
- template/article-template is updated to enable discussion on the article
- template/article-bublishing-checklist is updated
- Redesigned article headers with standardized metadata and author attribution.
- Standardized difficulty levels and badges.
- Improved contributor profile layout with light and dark theme support.
- Updated article template and publishing checklist.
- Standardized article typography, spacing, tables and visual presentation. (#44)
- Unified collapsible interview and practice question designs.
- Updated the Composition in Python article to demonstrate the standardized learning experience.
- Improved Knowledge Library navigation and content discoverability. (#46)
- Standardized module landing page styling with the existing author profile theme.
- Replaced hardcoded homepage career cards with dynamically generated reusable components. (#48)
- Enabled shared knowledge modules across multiple career paths without duplicating educational content.
- Preserved career path context when navigating to engineering modules.
- Improved responsive layouts and light and dark theme consistency.
  


## [0.2.0] - 2026-12-23
### Added
- Structured GitHub bug report template to standardize issue reporting and triage.
- pull request template is added for auto detection
- CNAME bug fix, website won't crash after every merge
- Github name is fixed on the website
- Integrated Google Analytics 4 for website traffic and user engagement measurement.
- Added opt-in cookie consent for Google Analytics and GitHub repository statistics.
- Added cookie settings and Privacy Policy links to the Website Footer. 
- Configured branch protection for the main branch to enforce pull request-based changes.
- Added an automated CI workflow to validate development and production MkDocs builds before merging.
- Separated pull request validation from production   deployment.
- Configured read-only permissions and pinned GitHub Actions dependencies for improved security.
- Enforced successful CI status checks before merging pull requests into the main branch.
- Introduced a standardized educational article template.
- Added an article quality, SEO and publishing checklist.
- Added the first Python learning article on object composition and dependency injection.
- Linked educational content with interview preparation.
- Improved hyperlink and table of contents styling across light and dark themes.
- Dedicated Contribute page with structured contribution options.
- Step-by-step contributor journey for article creation, code examples and interview questions.
- Contributor resources with direct links to templates, publishing checklist and contribution guidelines.
- Licensing and contributor attribution information.
  

### Changed
- Updated the Privacy Policy to disclose analytics
- Separated development and production MkDocs configurations.
- Updated GitHub Actions to deploy using the production configuration.
- Added Contribute to the primary website navigation.
  

### Security
- Disabled optional analytics and GitHub repository  statistics by default to respect visitor privacy.
 



## [0.1.0] - 2026-12-20
### Added

- Role-based career navigation.
- Redesigned homepage and career cards.
- Shared brand identity and theme colours.
- Author and maintainer profile.
- GitHub and LinkedIn profile links.
- Pull request template.


### Changed

- Reorganised navigation around Career Paths,
  Knowledge, Interview Prep and About.
- Updated the contributor guide, About page
  and site footer.
- Clarified licensing for source code (MIT)
  and educational content (CC BY 4.0).
- Excluded the project name, logos and visual
  brand assets from both license grants.

### Infrastructure

- Updated GitHub organization and repository
  names to theagenticguru.
- Established automated GitHub Pages deployment
  when changes reach main.

### Development History

#### 2026-12-20

- Redesigned homepage, header and career cards.
- Reorganised website navigation.
- Improved author profile accessibility.

#### 2026-12-16

- Updated the GitHub Actions workflow for
  building and deploying the MkDocs website.