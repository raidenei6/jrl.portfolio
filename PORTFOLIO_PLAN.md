# PORTFOLIO WEBSITE — MASTER DEVELOPMENT PLAN

**Project:** Personal Developer Portfolio  
**Owner:** GitHub user `raidenei6`  
**IDE:** Visual Studio Code  
**AI Developer:** Built-in IDE Coding Agent  
**Framework:** Next.js  
**Language:** TypeScript  
**Styling:** Tailwind CSS  
**Architecture:** Next.js App Router  
**Deployment Target:** Vercel  
**Project Status:** Planning and Development

---

# 1. PROJECT OVERVIEW

## 1.1 Project Description

Develop a professional, modern, minimalist, and fully functional personal developer portfolio website.

The website will showcase my background, technical skills, software development projects, experience, and contact information.

The design must follow the provided reference screenshots and luxury gold-gradient color palette.

The website should combine:

- Minimalist black-and-white design.
- Luxury metallic gold accents.
- Oversized typography.
- Clean editorial layouts.
- Modern project showcase cards.
- Smooth page transitions.
- Interactive UI elements.
- Responsive layouts.
- Professional presentation.

The portfolio must be both visually impressive and technically functional.

This is not simply a static portfolio design. Every interactive feature must work correctly.

## 1.2 Primary Objectives

1. Present my software development projects professionally.
2. Showcase my technical skills.
3. Demonstrate my frontend and backend development capabilities.
4. Provide direct access to my GitHub repositories.
5. Allow visitors to contact me.
6. Provide a downloadable resume.
7. Create a responsive and accessible user experience.
8. Demonstrate clean software architecture and maintainable code.

---

# 2. DEVELOPER INFORMATION

Use the following actual profile information.

**GitHub Username:**
raidenei6

**GitHub Profile:**
https://github.com/raidenei6

**Email:**
lopezjamesryan6@gmail.com

Do not invent additional social media accounts.

Make profile information centralized in:

`src/data/profile.ts`

Use configurable fields for:

- Display name.
- Professional title.
- Short introduction.
- About description.
- Email address.
- GitHub profile.
- Resume file.
- Availability status.
- Social media links.

Do not invent personal achievements, employment history, certifications, or professional experience.

Use placeholders where information is unavailable.

---

# 3. DESIGN REFERENCES AND VISUAL IDENTITY

The uploaded reference screenshots are the primary visual design references.

The references establish three major layouts:

1. Home page with a large hero section, portrait, introduction, featured projects, and footer.
2. Skills page with a black background and categorized skill cards.
3. Projects page with a white background and project gallery.

The supplied gold-gradient image establishes the accent color palette.

The implementation should follow the visual direction without copying the original design exactly.

## 3.1 Design Philosophy

The overall design should communicate:

- Professionalism.
- Creativity.
- Technical capability.
- Simplicity.
- Confidence.
- Attention to detail.

Avoid excessive decorations, unnecessary gradients, and overcrowded layouts.

Use whitespace effectively.

## 3.2 Color Palette

Use the exact supplied gold colors.

| Color | Hex | Usage |
|---|---|---|
| Gold Gray | #9F9295 | Neutral gold accent |
| Gold Primary | #E0AA3E | Main gold accent |
| Gold Light | #FAF398 | Highlight |
| Gold Dark | #B88A44 | Deep gold accent |
| Dark Background | #080808 | Dark pages |
| Light Background | #F7F7F5 | Light pages |
| Dark Text | #151515 | Text on light pages |
| White Text | #FFFFFF | Text on dark pages |
| Muted Text | #A0A0A0 | Secondary text |

## 3.3 Gold Gradient

Primary gradient:

```css
linear-gradient(
  110deg,
  #9F9295 0%,
  #E0AA3E 35%,
  #FAF398 55%,
  #B88A44 100%
);
```

Use the gradient for:

- Important buttons.
- Selected navigation indicators.
- Highlighted headings.
- Borders and decorative details.
- Interactive hover states.
- Small visual accents.

Avoid using the gold gradient on every element.

## 3.4 Typography

Use a clean modern typography system.

Recommended:

- Headings: Space Grotesk.
- Body: Inter.
- Optional editorial accent: a restrained serif or script font.

Typography requirements:

- Large hero headings.
- Strong visual hierarchy.
- Comfortable paragraph line height.
- Consistent font weights.
- Responsive font sizes.
- Good readability.

## 3.5 Theme Distribution

| Page | Theme |
|---|---|
| Home | White |
| About | Black |
| Skills | Black |
| Projects | White |
| Project Details | White |
| Contact | White |

Use consistent navigation and footer styling across all routes.

---

# 4. TECHNOLOGY STACK

Use the following technologies.

## Core Technologies

- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS.

## UI and Animation

- Framer Motion.
- Lucide React.

## Validation

- Zod.

## Backend and Contact

- Send validated contact form submissions from the portfolio through Gmail SMTP using a server-only App Password.
- Use Vercel Hobby Firewall rate limiting for the `/api/contact` route.
- Keep Gmail SMTP credentials out of browser code and source control.

## Deployment

- GitHub.
- Vercel.

## Development Requirements

Use current stable compatible package versions.

Before installing dependencies, inspect the existing package.json.

Avoid unnecessary dependencies.

Do not replace working configurations without a valid technical reason.

---

# 5. WEBSITE ROUTES

Create the following routes.

| Route | Page | Description |
|---|---|---|
| `/` | Home | Main landing page |
| `/about` | About | Personal introduction |
| `/skills` | Skills | Technical capabilities |
| `/projects` | Projects | Project gallery |
| `/projects/[slug]` | Project Details | Individual project information |
| `/contact` | Contact | Contact information and form |

All routes must work through direct URL access and internal navigation.

Create appropriate not-found handling for invalid project slugs.

---

# 6. NAVIGATION SYSTEM

Create a reusable responsive navigation component.

File:

`src/components/layout/Navbar.tsx`

Navigation items:

- Home
- About
- Skills
- Projects
- Contact

Requirements:

1. Correct route navigation.
2. Active page indication.
3. Responsive mobile menu.
4. Menu open and close functionality.
5. Keyboard accessibility.
6. Proper focus management.
7. Smooth interactions.
8. Consistent appearance across all pages.

The navigation must not break when transitioning between light and dark pages.

---

# 7. HOME PAGE

Route:

`/`

File:

`src/app/page.tsx`

The Home page is the main introduction to the portfolio.

Follow the first uploaded reference.

## Section 1: Hero

Requirements:

- Large hero typography.
- Personal portrait.
- Developer introduction.
- Minimalist layout.
- Gold accent details.
- Subtle entrance animation.

Suggested heading:

"Developer & Creator"

Suggested supporting text:

"Building meaningful digital experiences through creativity, technology, and continuous learning."

Do not invent a profile photograph.

Use a clearly marked placeholder until an actual portrait is provided.

## Section 2: Introduction

Include:

- Short professional introduction.
- Brief background.
- About Me navigation link.

Suggested content:

"I'm a Computer Science student and aspiring software developer passionate about building functional, intuitive, and meaningful digital experiences. I enjoy exploring new technologies, solving problems, and turning ideas into practical applications."

The content must remain editable through centralized profile data.

## Section 3: Featured Projects

Display selected projects.

Each card must contain:

- Project image.
- Project name.
- Short description.
- Technologies.
- View Project link.

Use reusable project components.

## Section 4: Contact CTA

Suggested heading:

"Got a project in mind? Let's talk."

Include a functional contact navigation link.

## Section 5: Footer

Include:

- GitHub profile.
- Email.
- Navigation links.
- Copyright.
- Small decorative typography.

---

# 8. ABOUT PAGE

Route:

`/about`

Theme: Dark.

Include:

- Personal introduction.
- Educational background.
- Development interests.
- Technical journey.
- Professional goals.
- Relevant project highlights.

Use actual information only.

Do not invent employment history or certifications.

Create an editable structure so additional information can be added later.

---

# 9. SKILLS PAGE

Route:

`/skills`

File:

`src/app/skills/page.tsx`

Follow the second uploaded reference.

Theme: Black.

Suggested heading:

"Skills that fuel my passion."

## Skill Categories

### 1. Frontend Development

Examples:

- HTML
- CSS
- JavaScript
- TypeScript
- React
- Next.js
- Tailwind CSS

Only display technologies that I can verify or confirm.

### 2. Backend Development

Examples:

- Python
- Django
- REST APIs

### 3. Programming Languages

Examples:

- Java
- Kotlin
- Python
- JavaScript
- TypeScript
- PHP

### 4. Database Management

Examples:

- SQLite
- Firebase
- Supabase

### 5. Mobile App Development

Examples:

- Android Studio
- Kotlin
- Jetpack Compose
- Android Room

### 6. AI and Machine Learning

Examples:

- TensorFlow
- CNN
- EfficientNet
- YOLO
- Computer Vision

### 7. Development Tools

Examples:

- Git
- GitHub
- VS Code
- Android Studio
- Google Colab

### 8. Core Computer Science Concepts

Examples:

- Data Structures
- Algorithms
- Graph Theory
- Object-Oriented Programming
- Database Design

### 9. UI/UX Design

Examples:

- Responsive Design
- Interface Design
- User Experience Principles
- Prototyping

These are suggested categories and examples, not an instruction to claim proficiency in every technology.

## Skill Card Requirements

Each card must support:

- Category title.
- Technology icon.
- Technology name.
- Short category description.
- Optional skill details.

Use a centralized data file:

`src/data/skills.ts`

Avoid arbitrary proficiency percentages.

---

# 10. PROJECTS PAGE

Route:

`/projects`

File:

`src/app/projects/page.tsx`

Follow the third uploaded reference.

Theme: White.

Suggested heading:

"Welcome to my realm of wild projects and awesome creations."

## Project Gallery

Use a responsive grid.

Desktop:
- Two or three columns depending on available space.

Tablet:
- Two columns.

Mobile:
- One column.

## Project Card Requirements

Each card must display:

- Thumbnail.
- Project title.
- Short description.
- Technology tags.
- Category.
- Project details link.

Interactive requirements:

- Hover effects.
- Clickable project cards.
- Correct project detail navigation.
- Responsive image handling.

## Project Filters

Create category filters.

Suggested categories:

- All
- Web Development
- Mobile Development
- Artificial Intelligence
- Algorithms

Filtering must update the visible project list.

Do not reload the entire page when filtering.

---

# 11. ACTUAL GITHUB PROJECTS

Use these real repositories as the initial project sources.

## PROJECT 1: unieclear

Repository:

https://github.com/raidenei6/unieclear

Instructions:

- Inspect README.
- Inspect package.json.
- Inspect project source.
- Identify actual application purpose.
- Verify programming languages and frameworks.
- Identify major features.
- Find available screenshots.
- Verify whether a live deployment exists.

Do not assume technologies or functionality based only on the repository name.

## PROJECT 2: mango-sense-ai

Repository:

https://github.com/raidenei6/mango-sense-ai

Instructions:

- Inspect README.
- Inspect project structure.
- Identify actual AI implementation.
- Verify the model architecture.
- Verify the technologies used.
- Identify actual application features.
- Find available screenshots.
- Verify deployment availability.

Do not fabricate model accuracy, dataset size, or performance metrics.

## PROJECT 3: shortest-path

Repository:

https://github.com/raidenei6/shortest-path

Instructions:

- Inspect README.
- Inspect source code.
- Verify implemented algorithms.
- Identify programming language.
- Identify the user interface.
- Identify the actual pathfinding functionality.
- Find screenshots if available.

Do not claim algorithms are implemented unless verified in the source.

## Project Data Rules

Create:

`src/data/projects.ts`

Every project must support:

- ID.
- Slug.
- Name.
- Description.
- Long description.
- Thumbnail.
- Gallery.
- Technologies.
- Category.
- GitHub URL.
- Live demo URL.
- Featured status.
- Development role.
- Features.
- Challenges.
- Solutions.

Use null for unavailable optional URLs.

Never invent screenshots, deployment URLs, or source code links.

The repository links must point to the actual GitHub repositories.

---

# 12. PROJECT DETAIL PAGES

Route:

`/projects/[slug]`

Create a reusable dynamic project detail template.

Each project detail page must include:

1. Project title.
2. Project overview.
3. Project thumbnail.
4. Screenshot gallery.
5. Project objectives.
6. Main features.
7. Technologies used.
8. Development process.
9. Challenges encountered.
10. Solutions implemented.
11. GitHub repository link.
12. Live demo link when available.
13. Related projects.

Requirements:

- Dynamic routing.
- Valid slug checking.
- Proper metadata.
- Responsive layout.
- Working image gallery.
- Working external links.
- Not-found page for invalid projects.

Project content must come from centralized data.

---

# 13. CONTACT PAGE

Route:

`/contact`

Theme: White.

Suggested heading:

"Got a project in mind? Let's talk."

## Contact Information

Email:

lopezjamesryan6@gmail.com

GitHub:

https://github.com/raidenei6

Use clickable links.

## Contact Form

Fields:

- Name.
- Email.
- Subject.
- Message.

## Functional Requirements

1. Client-side validation.
2. Server-side validation with the shared Zod schema.
3. Send the message to the profile email using Gmail SMTP, with the visitor email as Reply-To.
4. Use a honeypot and Vercel Firewall rate limiting for spam protection.
5. Show success only after Gmail SMTP accepts the message for sending.
6. Provide clear error states and a direct email link fallback.
7. Accessible form controls.

Store the Gmail App Password in a server-side environment variable. Configure a Vercel Hobby Firewall rule for `POST /api/contact` at 5 requests per 10 minutes per IP. Do not expose or commit the App Password.

---

# 14. RESUME DOWNLOAD

Create a resume download action.

Expected file:

`public/resume/resume.pdf`

Requirements:

- Working download link.
- Correct filename.
- Clear button label.
- Handle missing resume file gracefully.

Do not create a fake resume.

---

# 15. ANIMATION AND INTERACTION

Use Framer Motion where appropriate.

## Required Animations

- Hero entrance animation.
- Scroll reveal.
- Project card hover.
- Gold gradient transitions.
- Navigation interactions.
- Button hover.
- Page transitions where compatible.

## Animation Principles

- Keep animations subtle.
- Avoid excessive movement.
- Avoid animation blocking.
- Respect reduced-motion preferences.
- Optimize performance.
- Avoid unnecessary client components.

Animations must improve the experience rather than distract from the content.

---

# 16. RESPONSIVE DESIGN

Support:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.

Requirements:

- Responsive typography.
- Responsive navigation.
- Flexible grids.
- Correct image sizing.
- Proper spacing.
- No horizontal overflow.
- Touch-friendly buttons.
- Accessible mobile menus.

Do not simply scale down the desktop layout.

Adapt each section to the available screen size.

---

# 17. SEO AND ACCESSIBILITY

Implement:

- Page titles.
- Meta descriptions.
- Open Graph metadata.
- Appropriate heading hierarchy.
- Semantic HTML.
- Descriptive image alt text.
- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels.
- Appropriate color contrast.
- Reduced-motion support.

Use descriptive page metadata for each route.

---

# 18. RECOMMENDED PROJECT ARCHITECTURE

Use the following structure.

```text
my-portfolio/
│
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── decorations/
│   ├── icons/
│   └── resume/
│       └── resume.pdf
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── about/
│   │   ├── skills/
│   │   ├── projects/
│   │   └── contact/
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   └── projects.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── validations.ts
│   │   └── email.ts
│   │
│   └── types/
│       └── index.ts
│
├── AGENTS.md
├── PORTFOLIO_PLAN.md
├── .env.example
├── .env.local
├── package.json
└── tsconfig.json
```

The agent may adjust the structure when technically justified.

Do not create unnecessary folders or duplicate components.

---

# 19. DEVELOPMENT PHASES

Development must be completed incrementally.

## PHASE 0 — Project Inspection and Planning

Tasks:

- Inspect existing files.
- Inspect package dependencies.
- Inspect installed Node.js version.
- Review reference screenshots.
- Review available assets.
- Inspect GitHub repositories.
- Prepare final architecture.
- Identify missing information.

Deliverable:

Approved technical implementation plan.

Do not make major changes before this review.

## PHASE 1 — Project Foundation

Tasks:

- Initialize Next.js.
- Configure TypeScript.
- Configure Tailwind CSS.
- Establish global CSS variables.
- Configure typography.
- Create reusable components.
- Establish responsive conventions.
- Create the data architecture.

Deliverable:

Working project foundation and design system.

## PHASE 2 — Home Page

Tasks:

- Navbar.
- Hero.
- Introduction.
- About preview.
- Featured projects.
- Contact CTA.
- Footer.

Deliverable:

Complete responsive Home page.

## PHASE 3 — Skills Page

Tasks:

- Skills heading.
- Skill categories.
- Technology icons.
- Skill cards.
- Responsive layout.

Deliverable:

Complete Skills page.

## PHASE 4 — Projects Page

Tasks:

- Project data.
- Project gallery.
- Project cards.
- Category filtering.
- Project detail routes.
- Screenshot galleries.

Deliverable:

Complete Projects section.

## PHASE 5 — About and Contact Pages

Tasks:

- Personal introduction.
- Education information.
- Development journey.
- Contact information.
- Contact form UI.

Deliverable:

Complete About and Contact pages.

## PHASE 6 — Contact SMTP Integration

Tasks:

- Validate the contact fields in the browser and API.
- Send messages through Gmail SMTP to the profile email.
- Use the visitor's email as Reply-To.
- Retain honeypot and Vercel Firewall rate limiting.
- Configure server-only environment variables.

Deliverable:

Contact form that sends messages using the owner's Gmail account.

## PHASE 7 — Animations and Polish

Tasks:

- Page transitions.
- Scroll animations.
- Hover effects.
- Gold interactions.
- Responsive improvements.
- Reduced-motion support.

Deliverable:

Polished website experience.

## PHASE 8 — Testing and Quality Assurance

Tasks:

- Route testing.
- Form testing.
- Link testing.
- Responsive testing.
- Accessibility testing.
- Image optimization.
- Production build.
- Browser console inspection.

Deliverable:

Verified production-ready application.

## PHASE 9 — Deployment

Tasks:

- GitHub repository setup.
- Production environment variables.
- Vercel configuration.
- Deployment.
- Domain configuration if available.
- Final production testing.

Deliverable:

Live portfolio website.

---

# 20. CODING AGENT WORKING RULES

These rules apply to every development phase.

## Rule 1 — Inspect Before Modifying

Always inspect the existing project before modifying files.

Never assume a file does not exist.

## Rule 2 — Work Incrementally

Implement one major feature at a time.

Do not build the entire website in a single operation.

## Rule 3 — Explain Changes

Before major changes, report:

- Objective.
- Files to modify.
- Dependencies.
- Technical approach.
- Potential risks.

## Rule 4 — Maintain Architecture

Use reusable components.

Keep data separate from presentation.

Avoid duplicated logic.

## Rule 5 — Protect Existing Work

Do not overwrite existing user files without inspecting them.

Do not delete existing functionality without approval.

## Rule 6 — Verify Functionality

Do not claim a feature is working unless it has been tested.

## Rule 7 — Avoid Fake Information

Never fabricate:

- Project descriptions.
- Technologies.
- Experience.
- Metrics.
- Repository links.
- Deployment links.
- Contact details.

## Rule 8 — Avoid Fake Interactions

Every button and link must perform its intended action.

## Rule 9 — Security

Never expose secrets.

Never commit `.env.local`.

Never hardcode API credentials.

Validate all server inputs.

## Rule 10 — Report Progress

At the end of each task, provide:

- Completed work.
- Modified files.
- Tests performed.
- Test results.
- Known issues.
- Next recommended task.

## Rule 11 — Preserve the Design

Follow the uploaded screenshots and exact gold palette.

Do not randomly change the visual direction between pages.

## Rule 12 — No Unnecessary Rewrites

Do not rewrite stable working components simply because another implementation is possible.

---

# 21. TESTING AND QUALITY ASSURANCE

Before deployment, verify every item.

## Navigation

- [ ] Home route works.
- [ ] About route works.
- [ ] Skills route works.
- [ ] Projects route works.
- [ ] Contact route works.
- [ ] Invalid project routes return not found.
- [ ] Mobile navigation works.

## Projects

- [ ] Project cards display correctly.
- [ ] Project filters work.
- [ ] Project detail pages work.
- [ ] GitHub links open correctly.
- [ ] Live demo links work when available.
- [ ] Images load correctly.

## Contact

- [ ] Required fields are validated.
- [ ] Invalid emails are rejected.
- [ ] Server-side validation works.
- [ ] Contact message is accepted by Gmail SMTP.
- [ ] Visitor email is set as Reply-To.
- [ ] Honeypot blocks automated form-fill attempts.
- [ ] Vercel Firewall rate limiting is configured for the contact API.
- [ ] Direct email link remains available when SMTP is unavailable.

## UI/UX

- [ ] Typography is consistent.
- [ ] Gold accents are consistent.
- [ ] Black and white page themes are correct.
- [ ] No horizontal overflow.
- [ ] Mobile layout works.
- [ ] Tablet layout works.
- [ ] Desktop layout works.
- [ ] Animations work.
- [ ] Reduced-motion support works.

## Technical

- [ ] No TypeScript errors.
- [ ] No unnecessary console errors.
- [ ] No broken routes.
- [ ] No missing assets.
- [ ] No exposed secrets.
- [ ] Production build succeeds.

---

# 22. DEPLOYMENT

Target platform:

Vercel.

Repository:

Create a dedicated repository for the new portfolio.

Do not use any of the existing project repositories as the portfolio repository.

Deployment requirements:

1. Push the completed portfolio to GitHub.
2. Connect the repository to Vercel.
3. Configure environment variables.
4. Deploy the application.
5. Verify all production routes.
6. Test the production contact form.
7. Verify responsive layouts.
8. Configure a custom domain if available.

Do not deploy until the production build succeeds.

---

# 23. DEFINITION OF DONE

The portfolio is considered complete only when:

1. All planned pages exist.
2. All navigation works.
3. All actual GitHub projects are represented accurately.
4. Project detail pages work.
5. Skills are displayed correctly.
6. Contact form delivers actual emails.
7. Resume download works when the resume is provided.
8. Responsive design works.
9. Animations work properly.
10. Accessibility requirements are addressed.
11. SEO metadata is configured.
12. No critical console errors remain.
13. Production build succeeds.
14. Production deployment is verified.

Visual completion alone does not mean the project is finished.

---

# 24. INITIAL INSTRUCTION TO THE CODING AGENT

You are now assigned as the lead developer and software architect for this portfolio project.

Your first responsibility is to read this entire document and inspect the existing project.

DO NOT immediately generate the entire website.

Start with PHASE 0.

Your first response must include:

1. Current project structure.
2. Current installed dependencies.
3. Node.js and package manager versions.
4. Recommended final architecture.
5. Required dependencies.
6. GitHub repository inspection results.
7. Missing assets and information.
8. Potential technical issues.
9. Step-by-step implementation plan.

After the inspection, wait for my approval before making major structural changes.

Once approved, proceed phase by phase.

For every phase, implement, inspect, test, fix, and report before proceeding.

Your goal is to produce a professional, visually consistent, maintainable, secure, responsive, and fully functional developer portfolio.

**Quality, functionality, maintainability, and design consistency are equally important.**