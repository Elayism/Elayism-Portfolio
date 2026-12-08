# ELAYISM \| Personal Portfolio Website Content & Build Blueprint

> **Purpose of this file:** Give Kilo Code a complete content and
> implementation brief for building a polished, responsive, live
> personal portfolio website for **Elay Sam De Guzman**, known
> professionally as **Elay**. This file is both the content source and
> the build specification. Use it as the single source of truth, but
> preserve the verification notes and placeholders. Do not invent
> missing facts, metrics, clients, dates, project outcomes,
> certifications, or images.

------------------------------------------------------------------------

# 0. INSTRUCTIONS FOR KILO CODE

Build a complete, production-ready personal portfolio website using the
content and guidance in this document.

## Primary objective

Create a portfolio that communicates a coherent professional identity
rather than presenting a random list of unrelated skills. The central
story is:

**I work at the intersection of technology, digital operations, customer
experience, and creative problem-solving.**

I can build and maintain digital products, support people using
technology, organize operational workflows, communicate with customers
and international teams, conduct research, and use modern AI tools to
work more effectively.

The website should help potential employers, clients, collaborators, and
program partners quickly understand:

1.  Who I am.
2.  What I do.
3.  What I have actually worked on.
4.  Which tools and technologies I use.
5.  How my technical, operational, customer-facing, and teaching
    experiences connect.
6.  How to contact me or review my work.

## Important content rules

-   Use **Elay** as the main display name. Use **Elay Sam De Guzman** in
    the About section, footer, metadata, and formal contexts.
-   My existing portfolio URL is
    `https://elayism.github.io/MyPortfolio`.
-   My personal identity/handle is **elayism**.
-   Do not invent a job title that implies I am a senior engineer,
    executive, licensed professional, or specialist beyond the evidence
    in this document.
-   Do not describe my freelance Full-Stack Developer work as WordPress
    development. WordPress experience belongs to my Accessifiers work
    and other website administration experience.
-   Do not claim that I am a lawyer, paralegal, data scientist, senior
    software engineer, certified accessibility specialist, licensed
    contractor, or certified project manager.
-   Do not invent clients, company names, project URLs, performance
    metrics, revenue, conversion rates, team sizes, user counts, awards,
    or testimonials.
-   Use approximate dates exactly as marked. Where dates are incomplete,
    show years only or omit dates.
-   Keep the voice natural, direct, curious, confident, and human. Avoid
    corporate buzzwords, generic claims, fake enthusiasm, and
    exaggerated statements.
-   Never use the em dash character. Use commas, parentheses, periods,
    or a regular hyphen.
-   Make every section easy to edit later.
-   Use meaningful image placeholders and an asset manifest. Do not use
    random stock photos as if they depict me or my actual work.
-   Do not publish private personal information such as home address,
    date of birth, personal health information, religious affiliation,
    or other sensitive details.
-   Do not add a fabricated phone number or email address. Add a clearly
    marked configuration placeholder until I provide the public contact
    email.
-   Do not expose API keys, credentials, private repository data, or
    environment variables.

## Suggested implementation

Choose the best modern stack already available in the repository. If
starting from an empty project, prefer:

-   Next.js with TypeScript
-   Tailwind CSS
-   Reusable React components
-   Lucide icons
-   Local assets in `/public/images/`
-   A simple project data structure so projects can be edited without
    rewriting layouts
-   A contact link using email once a real public email is supplied,
    plus LinkedIn and GitHub if verified

Do not add a backend or database unless required. The first version can
be a fast static portfolio.

## Visual direction

Create an editorial, modern, personal, technically literate design. It
should feel like a combination of:

-   A developer's portfolio
-   A personal digital journal
-   A creative technologist's workspace
-   A carefully curated professional profile

The website should be visually distinctive without being overly flashy.

Suggested direction: - Dark charcoal or near-black base, warm off-white
text, muted gray surfaces. - One restrained accent color, such as
electric lime, soft violet, or warm orange. Pick one and use it
consistently. - Strong typography, generous spacing, crisp grids, subtle
borders, and tasteful motion. - A mix of editorial text layouts,
image-led project cards, code-inspired details, and personal visual
elements. - Avoid generic gradients on every section, excessive
glassmorphism, and template-looking corporate layouts. - Include a
light/dark theme only if it can be implemented cleanly. A refined single
theme is better than a poorly executed theme toggle. - Mobile-first,
responsive, keyboard accessible, and fast.

The site should feel like **a changelog of a life in progress**: a
person who learns, builds, teaches, experiments, and keeps improving.

## Proposed navigation

-   Home
-   About
-   Work
-   Skills
-   Notes (optional, can be hidden until content exists)
-   Contact

Sticky navigation is acceptable, but keep it lightweight. On mobile, use
a clean accessible menu.

## Required pages or sections

At minimum, build a polished single-page portfolio with: 1. Hero 2.
Quick profile / professional snapshot 3. About 4. Capabilities 5.
Selected work / projects 6. Experience timeline 7. Tools and
technologies 8. Teaching and accessibility 9. Personal interests / human
side 10. Contact 11. Footer

If a multi-page structure is more suitable, keep the same content and
ensure the homepage remains complete.

------------------------------------------------------------------------

# 1. BRAND IDENTITY

## Name

**Elay Sam De Guzman**

## Preferred name

**Elay**

## Personal handle

**elayism**

## Brand concept

**A changelog of a life in progress.**

This is the guiding idea behind the site. It communicates continuous
learning, experimentation, building, reflection, and growth. It can
influence small UI details such as version numbers, timestamps, log
entries, section labels, and project status tags.

Possible supporting phrases: - Past versions. Future builds. - Building,
learning, and figuring things out. - A work in progress, by design. -
Different disciplines, one curious mind. - A little bit of code, a
little bit of creativity, and a lot of problem-solving.

Use these as optional microcopy, not all at once.

## Brand personality

-   Curious
-   Adaptable
-   Technical
-   Practical
-   Thoughtful
-   Creative
-   Approachable
-   Resourceful
-   People-oriented
-   Always learning

## Brand voice

Write like a real person who knows their work and can explain it
clearly. Avoid sounding like a corporate agency or a motivational
speaker.

Preferred: \> I enjoy working with both people and technology. Some days
that means building a web application, other days it means
troubleshooting a user's issue, organizing a workflow, researching a
problem, or helping someone understand a new tool.

Avoid: \> I am a results-driven, innovative, dynamic, multi-talented
professional leveraging synergies to deliver transformative solutions.

------------------------------------------------------------------------

# 2. HERO SECTION

## Main hero copy

**ELAY SAM DE GUZMAN**

### Headline option A (recommended)

**I build, support, and improve digital experiences.**

### Supporting paragraph

I'm Elay, a technology and operations professional from the Philippines.
My experience spans web development, website administration, IT and
customer support, digital operations, CRM, research, and technical
education. I enjoy figuring things out, making technology easier to use,
and turning scattered tasks into organized, working systems.

### Short descriptor

**Web Development · Digital Operations · Technical Support · Creative
Technology**

### CTA buttons

-   **Explore my work** → scroll to selected work
-   **Get in touch** → contact section or configured email link

### Small availability label

Use a neutral label such as: **Open to meaningful remote opportunities
and collaborations**

Do not say "available immediately" unless reconfirmed.

## Alternative hero headlines

Use one main headline and optionally rotate or display one supporting
phrase. Do not cram every option into the hero.

1.  Technology, operations, and ideas brought together.
2.  I make digital things work better.
3.  Building useful things, supporting people, staying curious.
4.  A practical mind for technology and the work around it.
5.  From code to customer support, I like solving problems.
6.  Making technology more useful, accessible, and human.

## Hero visual

Create a visually interesting composition, not a generic stock photo.

Suggested composition: - A genuine portrait of me on one side, if I
upload one. - On the other side, a layered collage of browser windows,
code snippets, task cards, a video-editing timeline, and small UI
panels. - A small "currently building / learning" panel. - A subtle
version label such as `elayism.log / v2026.12`.

**Image placeholder:** `/public/images/profile/elay-portrait-main.webp`

If no portrait is available, use a designed typographic identity card or
abstract workspace collage. Never generate a fake photorealistic
portrait and present it as me.

------------------------------------------------------------------------

# 3. QUICK PROFESSIONAL SNAPSHOT

Use a compact grid directly after the hero.

## Snapshot copy

**A multidisciplinary background, grounded in practical work.**

I have worked across freelance development, nonprofit and
accessibility-focused technology programs, customer support, AI training
data quality review, and technical instruction.

### Snapshot cards

**Web & Software** Building websites, web applications, and
database-backed systems through freelance and project work.

**Digital Operations** Managing websites, digital tools, documentation,
program workflows, and day-to-day coordination.

**People & Support** Helping customers and users through technical
issues, questions, follow-ups, and clear communication.

**Research & AI** Using research methods and AI-assisted tools for
development, analysis, review, and productivity.

**Teaching & Accessibility** Teaching video editing and block-based
programming, including technology education for Deaf learners using
Filipino Sign Language.

**Creative Work** Video editing, visual content, website presentation,
and digital storytelling.

Optional facts strip: - Based in the Philippines - Remote-work
experience - International team and customer communication - English:
professional fluent / C2 as self-reported - Personal handle: `@elayism`

Do not display age, birth date, home location, or sensitive personal
details.

------------------------------------------------------------------------

# 4. ABOUT ME

## Section title

**A little context behind the work.**

## Main About copy

I'm Elay Sam De Guzman, a Philippines-based technology and digital
operations professional with a background that doesn't fit into just one
box.

I started with an interest in programming and building things for the
web. Through freelance work, I developed websites and database-backed
applications, including point-of-sale and inventory-related systems.
That experience taught me to think through requirements, work with data,
troubleshoot problems, and take projects from an idea toward a working
solution.

My work later expanded into program operations and technology support.
At Accessifiers, I worked across website administration, WordPress and
Wix, Microsoft 365, device management, IT support, documentation, and
accessibility-focused programs. It was a role that required switching
between technical tasks, coordination, communication, and helping people
use digital tools.

I've also worked in customer support and BPO environments, where clear
communication, patience, troubleshooting, and follow-through matter. In
another role, I reviewed legal materials for AI training data, following
structured guidelines and checking work for accuracy. I have also taught
video editing and helped Deaf students learn block-based programming
through Filipino Sign Language.

These experiences may look different on paper, but they connect through
a common thread: I like understanding how things work, helping people
solve problems, and making systems more useful.

I'm interested in work where technology and people meet, especially
roles that value adaptability, clear communication, practical
problem-solving, and continuous learning.

## Short About version

I'm a multidisciplinary technology and operations professional with
experience in web development, digital platforms, IT support, customer
service, CRM, research, AI-assisted workflows, and technical education.
I enjoy moving between building systems and helping people use them.

## Personal working philosophy

### Build with purpose.

I like creating things that solve an actual problem, whether that's a
website, an internal tool, or a more organized workflow.

### Make technology understandable.

Good technical work isn't only about making something function. It's
also about helping people understand and use it.

### Stay adaptable.

Different projects call for different tools and perspectives. I enjoy
learning new systems and connecting ideas across disciplines.

### Care about the details.

A small configuration issue, unclear instruction, or disorganized record
can affect the whole experience. I try to pay attention to the details
that keep work moving.

### Keep learning.

I don't see a career as a fixed identity. It's a collection of skills,
experiences, experiments, and lessons that keep developing.

------------------------------------------------------------------------

# 5. WHAT I DO / CAPABILITIES

Build this as a set of visually distinct capability cards. Each card
should include a concise summary, specific examples, and relevant tool
tags.

## 5.1 Web Development

**From interface to database, I enjoy building practical web
experiences.**

My freelance development experience includes business websites, web
applications, point-of-sale and inventory-related systems, and
database-backed projects. I work across frontend and backend
technologies and use Git-based workflows for project development.

**Relevant work** - Building business and informational websites. -
Developing web applications. - Working with database-backed features. -
Implementing CRUD-style functionality and data handling. -
Troubleshooting and refining existing projects. - Translating
requirements into practical technical solutions.

**Technologies** HTML, CSS, JavaScript, TypeScript, PHP, SQL,
PostgreSQL, Python, Next.js, Supabase, Git, GitHub, Visual Studio Code.

**Image placement** `/public/images/capabilities/web-development.webp`
Use a real screenshot of a project, editor, browser preview, or code
workspace. Blur or remove private client data.

## 5.2 Website Administration & CMS

**Keeping websites useful, current, and working.**

I have hands-on experience maintaining and administering websites using
WordPress and Wix. My work has included page and content management,
website updates, layout work, troubleshooting, and maintaining digital
learning and accessibility platforms.

**Relevant work** - WordPress site administration. - Page building and
content updates. - Elementor and Gutenberg editing. - Wix and Wix Studio
site management. - Website maintenance and troubleshooting. - Custom
content structures and dynamic content exposure. - SEO-related site
tasks and Google Search Console. - Learning-platform and program website
support.

**Technologies** WordPress, Elementor, Gutenberg, ACF, CPT UI, Tutor
LMS, Rank Math, Google Search Console, Wix, Wix Studio, Velo.

**Image placement** `/public/images/capabilities/cms-admin.webp` Use
screenshots of WordPress dashboards, Elementor editing, Gutenberg, Wix
Studio, and actual public websites. Hide admin emails, private URLs,
user records, and credentials.

## 5.3 IT & Technical Support

**Helping people get back to what they need to do.**

My technical support experience includes user assistance,
troubleshooting, software and device setup, Microsoft 365 support,
remote assistance, IT tickets, and onboarding/offboarding workflows.

**Relevant work** - Troubleshooting user-facing technical issues. -
Supporting Microsoft 365 tools. - Helping with device setup and
management. - Using remote support tools. - Handling and documenting IT
tickets. - Supporting onboarding and offboarding. - Explaining technical
steps in understandable language.

**Technologies** Microsoft 365, Windows, JAMF, AnyDesk, IT ticketing
systems, Microsoft Teams, Google Workspace.

**Image placement** `/public/images/capabilities/it-support.webp` Use a
real desk setup, sanitized support ticket screenshot, device setup
photo, or remote support workflow image.

## 5.4 Customer Support & Communication

**Patient, clear communication is part of solving the problem.**

I have customer support and BPO experience involving phone
communication, customer inquiries, troubleshooting, follow-ups,
escalation, and professional communication. I am comfortable
communicating with customers and international teams through different
channels.

**Relevant work** - Inbound and outbound calls. - Customer inquiries and
issue handling. - Troubleshooting and explaining solutions. - Follow-ups
and escalation. - Script-based communication and SOPs. - Customer and
prospect records. - Clear written and spoken communication.

**Image placement** `/public/images/capabilities/customer-support.webp`
Use a genuine workspace/headset photo or a designed illustration of a
support conversation. Do not use fake customer screenshots.

## 5.5 Digital Operations & Coordination

**The work behind the work.**

I have supported program operations and digital workflows that involve
coordination, documentation, participant communication, website
administration, task tracking, and collaboration with international
teams.

**Relevant work** - Program and project coordination. - Organizing
digital records and documentation. - Coordinating tasks and
follow-ups. - Managing digital platforms. - Supporting program
participants and teams. - Maintaining operational information. -
Switching between technical and administrative priorities.

**Tools** Monday.com, Monday CRM, Asana, ClickUp, Trello, Azure DevOps,
Google Workspace, Microsoft 365, Slack, Zoom.

**Image placement**
`/public/images/capabilities/digital-operations.webp` Use a clean task
board screenshot with dummy data, a documentation layout, or a real but
sanitized workflow.

## 5.6 CRM, Research & Lead Generation

**Finding information, keeping records organized, and following
through.**

My experience includes CRM updates, prospect research, cold calling,
business outreach, lead generation, follow-up, and organizing
information in structured records.

**Relevant work** - Prospect and company research. - Lead generation and
business outreach. - Cold calling and follow-up. - CRM record updates. -
Customer and prospect data organization. - Research using company
websites, LinkedIn, Google, directories, and GitHub. - Turning
unstructured information into organized spreadsheets.

**Tools** Monday CRM, HubSpot, GoHighLevel (familiarity/working
knowledge; do not imply advanced expertise), Google Sheets, Excel,
LinkedIn, Google Search, company websites, GitHub.

**Image placement** `/public/images/capabilities/research-crm.webp` Use
a sanitized CRM board or spreadsheet with fictional sample data. Never
show real prospect contact details.

## 5.7 AI-Assisted Workflows

**Using AI as a practical tool, with human review.**

I actively use modern AI tools to support development, research,
debugging, content work, problem-solving, and productivity. I treat AI
as an assistant, not an unquestioned source of truth. Outputs still need
review, testing, and judgment.

**Tools** ChatGPT, Claude, Claude Code, Gemini, Microsoft Copilot, Kilo
Code, Cline, Antigravity.

**Ways I use AI** - Exploring and understanding code. - Debugging and
implementing features. - Research and technical investigation. -
Drafting and refining documentation. - Brainstorming and structuring
ideas. - Supporting repetitive or multi-step workflows. - Reviewing
outputs against requirements.

**Image placement** `/public/images/capabilities/ai-workflow.webp` Use
an actual screenshot of a coding assistant workflow with private
information removed, or a designed multi-window AI development collage.

## 5.8 Video Editing & Creative Production

**Making information easier to watch, follow, and understand.**

I have experience teaching video editing and working with video-editing
tools. My teaching experience involved helping learners understand
editing workflows and use creative software.

**Tools** CapCut, Adobe Premiere Pro, Adobe After Effects, OBS, Loom,
Canva, Photoshop, Figma.

**Relevant work** - Video editing instruction. - Editing and assembling
video content. - Screen recording and demonstrations. - Preparing
instructional material. - Visual content and presentation. - Supporting
learners through technical and creative workflows.

**Image placement** `/public/images/capabilities/video-editing.webp` Use
a real editing timeline, project stills, tutorial recording setup, or a
collage of editing software. Do not use copyrighted footage without
permission.

## 5.9 Technical Education & Accessibility

**Technology should be something more people can participate in.**

I have taught video editing and supported technology education for Deaf
learners. Through Tech for Fun, I taught block-based programming using
Filipino Sign Language, helping students explore programming and create
their own games.

**Relevant work** - Teaching block-based programming to Deaf students. -
Using Filipino Sign Language in technical instruction. - Supporting
learners with different communication needs. - Video editing
instruction. - Technical demonstrations and learner support. -
Accessibility-focused website and program support.

**Image placement**
`/public/images/capabilities/teaching-accessibility.webp` Use only
photos with permission and appropriate consent. Consider photos of
learning materials, classroom setups, student-created projects, or
hands-on activities without identifiable students unless permission is
documented.

------------------------------------------------------------------------

# 6. SELECTED WORK / PROJECTS

Build a visually rich project gallery. Use image-led cards, but keep the
text readable and avoid making every card identical. Projects should be
filterable by category if practical.

**Important:** The project details below are based on known experience.
If a project has no public link or screenshot, show it as a case-study
card with a neutral placeholder and label it accurately. Do not invent a
URL.

## Project 01: Freelance Web Applications & Business Systems

**Category:** Web Development / Full-Stack\
**Period:** Approximately 2021-2024\
**Role:** Freelance Full-Stack Developer

### Overview

A collection of freelance development work involving business websites,
web applications, and database-backed systems.

### What I worked on

-   Developed business websites.
-   Built web applications and database-backed functionality.
-   Worked on point-of-sale and inventory-related systems.
-   Used PHP and SQL in application development.
-   Worked through client requirements and technical implementation.
-   Troubleshot and refined project functionality.

### What this demonstrates

-   Full-stack development fundamentals.
-   Practical database use.
-   Understanding of business workflows.
-   Independent project execution.
-   Troubleshooting and problem-solving.

### Technology tags

PHP, SQL, HTML, CSS, JavaScript, PostgreSQL, Git, GitHub.

### Visual assets

-   `/public/images/projects/freelance-apps/cover.webp`
-   `/public/images/projects/freelance-apps/screen-01.webp`
-   `/public/images/projects/freelance-apps/screen-02.webp`
-   `/public/images/projects/freelance-apps/database-view.webp`

**Asset note:** Use only screenshots from work I am allowed to show.
Remove client names, customer data, passwords, API keys, and
confidential business information.

**Public project link:** Not supplied. Do not invent one.

## Project 02: Accessifiers Digital Platforms

**Category:** Website Administration / Accessibility / Digital
Operations\
**Organization:** Accessifiers\
**Role:** Program Manager / Technology Specialist\
**Period:** Approximately two years

### Overview

Supported digital platforms and technology operations for an
organization focused on accessibility and learning. My work combined
website administration, program operations, technical support,
documentation, and coordination.

### What I worked on

-   Maintained and administered websites using WordPress and Wix.
-   Worked with Elementor and Gutenberg.
-   Supported digital learning and accessibility-related platforms.
-   Assisted with Microsoft 365 and technology operations.
-   Supported onboarding and offboarding processes.
-   Worked with JAMF, AnyDesk, and IT ticket workflows.
-   Helped maintain documentation and support communication across
    teams.
-   Contributed to program coordination and operational follow-through.

### What this demonstrates

-   Cross-functional digital operations.
-   Website administration.
-   Technical support and user assistance.
-   Accessibility-aware technology work.
-   Documentation and coordination.
-   Comfort working across different digital systems.

### Public link

https://accessifiers.org/

### Visual assets

-   `/public/images/projects/accessifiers/cover.webp`
-   `/public/images/projects/accessifiers/homepage.webp`
-   `/public/images/projects/accessifiers/website-admin.webp`
-   `/public/images/projects/accessifiers/programs.webp`
-   `/public/images/projects/accessifiers/team-or-workspace.webp`

Use real site screenshots and only photos that I have permission to
publish.

## Project 03: Deaf Access Learning

**Category:** Accessibility / Learning Platform / Website Administration

### Overview

A digital learning platform associated with Deaf access and learning. My
broader Accessifiers work included supporting websites and digital
platforms in accessibility-focused programs.

### Known involvement

Website and platform administration within my Accessifiers
responsibilities. Do not claim sole ownership, original design, or
development of the entire platform unless verified.

### Public link

https://deaf.axlearning.org/

### Visual assets

-   `/public/images/projects/deaf-access-learning/cover.webp`
-   `/public/images/projects/deaf-access-learning/homepage.webp`
-   `/public/images/projects/deaf-access-learning/learning-page.webp`
-   `/public/images/projects/deaf-access-learning/mobile-view.webp`

Use actual public-facing screenshots. Avoid displaying learner records
or private learning data.

## Project 04: Blind Access Learning

**Category:** Accessibility / Learning Platform / Website Administration

### Overview

A learning platform related to blind accessibility and digital learning.
Include this project as part of the broader accessibility-focused
website ecosystem.

### Known involvement

The project is listed among relevant Accessifiers-related website
projects. Do not add specific technical contributions beyond what can be
confirmed from the actual site and my work history.

### Public link

https://blind.axlearning.org/

### Visual assets

-   `/public/images/projects/blind-access-learning/cover.webp`
-   `/public/images/projects/blind-access-learning/homepage.webp`
-   `/public/images/projects/blind-access-learning/learning-page.webp`

Use actual screenshots. Do not claim accessibility compliance
certification or a formal audit unless verified.

## Project 05: Tech for Fun

**Category:** Education / Accessibility / Programming\
**Role:** Technical Instructor / Program Contributor\
**Period:** Full school year (exact dates not confirmed)

### Overview

A technology education initiative where I taught block-based programming
to Deaf students using Filipino Sign Language. Students explored
programming concepts and created their own games.

### What I did

-   Taught programming concepts through block-based tools.
-   Used Filipino Sign Language to communicate technical concepts.
-   Supported learners through practical exercises.
-   Helped students explore and build their own games.
-   Adapted instruction to the learners' communication needs.

### What this demonstrates

-   Technical instruction.
-   Communication and adaptability.
-   Accessibility-aware education.
-   Patience and learner support.
-   Turning technical concepts into practical activities.

### Visual assets

-   `/public/images/projects/tech-for-fun/cover.webp`
-   `/public/images/projects/tech-for-fun/classroom.webp`
-   `/public/images/projects/tech-for-fun/block-code.webp`
-   `/public/images/projects/tech-for-fun/student-project.webp`

**Privacy requirement:** Only use identifiable student images with
documented permission. If permission is unavailable, use close-ups of
learning materials, block-code screens, hands-on activity details, or
anonymized student-created game screenshots.

## Project 06: Skill ni Juan - Video Editing Instruction

**Category:** Education / Video Editing\
**Role:** Video Editing Instructor\
**Period:** 2024

### Overview

Worked as a video editing instructor, teaching learners how to use
editing tools and supporting them as they developed practical editing
skills.

### Tools

CapCut, Adobe Premiere Pro, Adobe After Effects.

### Visual assets

-   `/public/images/projects/skill-ni-juan/cover.webp`
-   `/public/images/projects/skill-ni-juan/editing-timeline.webp`
-   `/public/images/projects/skill-ni-juan/lesson-material.webp`
-   `/public/images/projects/skill-ni-juan/class-or-training.webp`

Use real training materials or editing examples that I am allowed to
share.

## Project 07: AI Training Data Quality Review

**Category:** AI / Research / Quality Assurance\
**Organization:** Amicus\
**Role:** AI Training Data Associate

### Overview

Worked with legal materials in an AI training data context, reviewing
content for accuracy and consistency while following structured
guidelines.

### What I worked on

-   Reviewing legal materials for AI training data.
-   Following task-specific guidelines.
-   Checking content for accuracy and consistency.
-   Performing structured review and quality checks.

### What this demonstrates

-   Attention to detail.
-   Guideline-based review.
-   Structured quality assurance.
-   Research and careful reading.
-   Understanding the importance of accuracy in AI-related workflows.

### Important note

This was AI training data work involving legal materials. It does not
mean I am a lawyer, paralegal, or legal advisor.

### Visual assets

-   `/public/images/projects/ai-data-review/cover.webp`
-   `/public/images/projects/ai-data-review/review-workflow.webp`
-   `/public/images/projects/ai-data-review/quality-check.webp`

Use a generic recreated visual or sanitized sample. Never display
confidential legal documents or proprietary work.

## Project 08: Personal Development & AI-Assisted Builds

**Category:** Personal Projects / AI-Assisted Development

### Overview

I actively explore modern development workflows using AI coding
assistants and contemporary web technologies. These experiments help me
learn, prototype, debug, and build practical applications.

### Tools and technologies explored

Next.js, TypeScript, Supabase, PostgreSQL, GitHub, VS Code, ChatGPT,
Claude Code, Gemini, Kilo Code, Cline, Antigravity.

### Content guidance

Add only projects that exist and can be shown. For each project,
provide: - Project name. - Problem it addresses. - What I personally
built. - Technologies actually used. - Current status. - Screenshots or
live link if available. - What I learned.

### Visual assets

-   `/public/images/projects/ai-builds/cover.webp`
-   `/public/images/projects/ai-builds/app-screen.webp`
-   `/public/images/projects/ai-builds/code-view.webp`

Do not invent project features or claim that a prototype is a production
product.

------------------------------------------------------------------------

# 7. EXPERIENCE TIMELINE

Use a clean vertical timeline with role, organization, date, short
summary, and a few concrete responsibilities.

## Freelance Full-Stack Developer

**Approx. 2021-2024**

Worked independently on freelance web and software development projects.

Highlights: - Built business websites. - Developed web applications. -
Worked on POS and inventory-related systems. - Built database-backed
functionality. - Used PHP and SQL. - Troubleshot and refined project
features. - Worked through client requirements and implementation.

**Tags:** PHP, SQL, Web Applications, Full-Stack, Databases, Freelance.

## Accessifiers - Program Manager / Technology Specialist

**Approximately two years**

Supported program operations and technology systems in an
accessibility-focused organization.

Highlights: - WordPress and Wix website administration. - Elementor and
Gutenberg. - Microsoft 365 support. - JAMF device management
workflows. - AnyDesk remote support. - IT ticket handling. - Onboarding
and offboarding support. - Documentation and team communication. -
Program coordination and accessibility-related technology support.

**Tags:** WordPress, Wix, Microsoft 365, JAMF, AnyDesk, Program
Operations, Accessibility.

## Skill ni Juan - Video Editing Instructor

**2024**

Taught video editing and supported learners using creative software.

Highlights: - Video editing instruction. - CapCut. - Adobe Premiere
Pro. - Adobe After Effects. - Technical demonstrations and learner
support.

**Tags:** Video Editing, Instruction, CapCut, Premiere Pro, After
Effects.

## Amicus - AI Training Data Associate

**Dates not confirmed**

Reviewed legal materials in an AI training data context.

Highlights: - Structured content review. - Accuracy and quality
checks. - Following review guidelines. - Careful handling of legal
materials for AI training.

**Tags:** AI Training Data, Quality Assurance, Research, Accuracy.

## Customer Support / BPO

**Dates and employer details not fully specified**

Worked in customer support environments involving customer
communication, troubleshooting, phone support, and service-related
workflows.

Highlights: - Phone-based customer support. - Handling customer
inquiries. - Troubleshooting and explaining solutions. - Follow-ups and
escalation. - Professional communication.

**Tags:** Customer Support, BPO, Phone Support, Troubleshooting.

## International Business Outreach / Cold Calling

**Netherlands-based organization; dates not confirmed**

Supported business outreach and prospecting through outbound
communication.

Highlights: - Cold calling. - Prospecting and lead generation. -
Business outreach. - Follow-up. - CRM updates. - International
communication.

**Tags:** Cold Calling, Lead Generation, CRM, International
Communication.

### Timeline implementation note

Do not force unknown dates into a chronological order that implies exact
employment dates. Allow "Dates not specified" or group entries with
approximate dates. Confirm exact months and years before publishing a
formal detailed CV timeline.

------------------------------------------------------------------------

# 8. SKILLS & TECHNOLOGY

Avoid a giant wall of logos. Organize tools into categories, use
searchable tags or expandable groups, and visually distinguish strong
hands-on experience from familiarity/exposure.

## Web development

-   HTML
-   CSS
-   JavaScript
-   TypeScript
-   PHP
-   Python
-   SQL
-   PostgreSQL
-   Next.js
-   Supabase
-   Git
-   GitHub
-   Visual Studio Code

## CMS and website platforms

-   WordPress
-   Elementor
-   Gutenberg
-   Advanced Custom Fields (ACF)
-   Custom Post Type UI (CPT UI)
-   Tutor LMS
-   Rank Math
-   Google Search Console
-   Wix
-   Wix Studio
-   Velo

## IT and productivity

-   Microsoft 365
-   Microsoft Word
-   Microsoft Excel
-   PowerPoint
-   Outlook
-   Microsoft Teams
-   Windows
-   Google Workspace
-   Gmail
-   Google Docs
-   Google Sheets
-   Google Drive
-   Google Forms
-   Google Calendar
-   Google Meet

## CRM and business platforms

-   Monday.com
-   Monday CRM
-   HubSpot
-   GoHighLevel (familiarity/working knowledge)
-   MailerLite
-   Mailchimp

## Project and task management

-   Asana
-   ClickUp
-   Trello
-   Monday.com
-   Azure DevOps

## Communication and remote collaboration

-   Slack
-   Zoom
-   WhatsApp
-   Microsoft Teams
-   Google Meet
-   Discord
-   AnyDesk

## Device and IT support

-   JAMF
-   AnyDesk
-   Windows
-   Microsoft 365
-   IT ticketing systems

## AI tools

-   ChatGPT
-   Claude
-   Claude Code
-   Gemini
-   Microsoft Copilot
-   Kilo Code
-   Cline
-   Antigravity
-   ChatGPT API

## Creative tools

-   Canva
-   Adobe Photoshop
-   Figma
-   CapCut
-   Adobe Premiere Pro
-   Adobe After Effects
-   OBS
-   Loom

## Automation familiarity

-   Zapier
-   Make

### Skills display rules

-   Do not assign arbitrary proficiency percentages.
-   Do not label every tool "expert."
-   Use labels such as "Hands-on", "Working knowledge", or "Familiarity"
    only when appropriate.
-   GoHighLevel should be marked as familiarity/working knowledge, not
    advanced expertise.
-   Zapier and Make should be described as basic/familiar experience.
-   Do not list unverified specialized systems such as Shopify, Gorgias,
    Entra ID, Intune, Active Directory, Athenahealth, QuickBooks, or
    other tools not confirmed in my experience.
-   Do not imply professional use of every programming language or tool
    simply because it appears in the skill list. The About and
    experience sections should provide context.

------------------------------------------------------------------------

# 9. EDUCATION & LEARNING

## Information Technology Studies

**Saint Vincent de Ferrer College**\
**2020-2022**

Studied Information Technology. Degree completion is not confirmed, so
do not display a completed BSIT degree or "graduate" status. Use
"Information Technology studies" or "BSIT coursework" until verified.

## STEM Academic Background

**2018-2020**

STEM strand, Honor Student.

## TESDA

English as Medium of Instruction (EMI).

Use the exact official credential title and credential details only
after verifying the certificate.

## Additional Learning

Self-directed and online learning in areas including: - WordPress. -
SQL. - eSTEM and technology education. - Modern web development. -
AI-assisted development tools.

Udemy course names, dates, certificates, and links can be added later
once verified.

### Education image ideas

-   `/public/images/about/education-learning.webp`
-   `/public/images/about/certificates/tesda-emi.webp`
-   `/public/images/about/certificates/wordpress-course.webp`
-   `/public/images/about/certificates/sql-course.webp`

Only show authentic certificates and remove private certificate IDs or
details if necessary.

------------------------------------------------------------------------

# 10. PERSONAL SIDE

This section should make the site feel like a person, not a resume. Keep
it tasteful and optional. It should show interests that are genuinely
part of my life without turning the portfolio into a personal diary.

## Intro copy

**Outside the tabs and task boards.**

I like learning things beyond my usual work. I'm interested in books,
language learning, fitness, outdoor activities, games, and the small
projects that keep curiosity alive. I enjoy being a beginner at
something, figuring it out, and noticing the progress along the way.

## Reading

I recently developed a stronger interest in reading, especially
self-improvement and classic literature. I use reading as a way to
explore ideas, reflect, and learn how other people understand the world.

Possible display: - A bookshelf-style collage. - A "currently reading"
card, editable manually. - A few book covers only if I upload them or
have permission to use them. - A link to Goodreads only after I
provide/confirm my public profile URL.

Do not invent my current book or reading status.

Image: `/public/images/personal/reading-shelf.webp`

## Language learning

I've been learning Spanish and enjoy the process of building vocabulary,
practicing, and measuring progress.

Image: `/public/images/personal/spanish-learning.webp`

Possible visual: language notebook, vocabulary cards, app progress
screenshot. Do not display account information.

## Fitness & outdoors

I enjoy fitness and outdoor activities, including running, calisthenics,
hiking/trekking, and exploring different sports.

Image gallery: - `/public/images/personal/running.webp` -
`/public/images/personal/calisthenics.webp` -
`/public/images/personal/hiking.webp` -
`/public/images/personal/outdoors-gallery-01.webp` -
`/public/images/personal/outdoors-gallery-02.webp`

Use actual personal photos only. Avoid publishing health metrics or
medical details.

## Creative curiosity

I enjoy experimenting with creative tools, editing video, exploring
design, and building small digital things.

Image: `/public/images/personal/creative-workspace.webp`

## Games & puzzles

I enjoy games and problem-solving activities. This can be represented
with a small visual card rather than a long biography.

Image: `/public/images/personal/games-and-puzzles.webp`

### Personal section caution

The personal section is optional. Keep it secondary to professional
content. Do not include religious affiliation, health history, exact
age, birth date, financial details, or private family information.

------------------------------------------------------------------------

# 11. PHOTO & IMAGE PLAN

I want the site to be visually rich and image-forward. Use many images
where they genuinely add context. Prioritize real photos, screenshots,
and project evidence over decorative stock images.

## A. Personal portrait

**Priority: High**

Files: - `/public/images/profile/elay-portrait-main.webp` -
`/public/images/profile/elay-portrait-secondary.webp` -
`/public/images/profile/elay-casual.webp`

Recommended shots: 1. Professional but relaxed head-and-shoulders
portrait. 2. Full or half-body portrait in a clean workspace. 3. Natural
candid photo for the About section.

Use the main portrait in the hero and a different image in About if
available. Do not reuse the same image everywhere.

## B. Working environment

**Priority: High**

Files: - `/public/images/workspace/desk-wide.webp` -
`/public/images/workspace/desk-detail.webp` -
`/public/images/workspace/monitor-setup.webp` -
`/public/images/workspace/laptop-work.webp`

Suggested shots: - Wide desk/workspace image. - Close-up of keyboard,
notebook, or monitor. - Monitor setup showing a real project or
development environment. - A natural working photo.

Remove private information from screens.

## C. Development evidence

**Priority: High**

Files: - `/public/images/development/code-editor.webp` -
`/public/images/development/web-app-preview.webp` -
`/public/images/development/database-project.webp` -
`/public/images/development/github-project.webp` -
`/public/images/development/mobile-responsive.webp`

Use actual code and app screenshots. If showing a recreated demo, label
it as a demo.

## D. CMS / website work

**Priority: High**

Files: - `/public/images/websites/accessifiers-site.webp` -
`/public/images/websites/deaf-learning-site.webp` -
`/public/images/websites/blind-learning-site.webp` -
`/public/images/websites/wordpress-editor.webp` -
`/public/images/websites/wix-studio-editor.webp` -
`/public/images/websites/elementor-editor.webp`

Prefer screenshots from live public websites and sanitized editing
environments.

## E. Teaching / accessibility

**Priority: High, subject to consent**

Files: - `/public/images/teaching/tech-for-fun-session.webp` -
`/public/images/teaching/block-code-exercise.webp` -
`/public/images/teaching/student-game-project.webp` -
`/public/images/teaching/video-editing-class.webp` -
`/public/images/teaching/lesson-material.webp`

Do not publish identifiable students without permission. Alternative:
crop to hands/materials, use project artifacts, or create
non-identifying visuals.

## F. Video editing / creative work

**Priority: Medium**

Files: - `/public/images/creative/premiere-timeline.webp` -
`/public/images/creative/after-effects-project.webp` -
`/public/images/creative/capcut-project.webp` -
`/public/images/creative/video-still-01.webp` -
`/public/images/creative/video-still-02.webp`

Use only work that can be publicly shared.

## G. Personal life

**Priority: Medium**

Files: - `/public/images/personal/reading.webp` -
`/public/images/personal/spanish.webp` -
`/public/images/personal/running.webp` -
`/public/images/personal/hiking.webp` -
`/public/images/personal/creative-hobby.webp`

These photos should add personality, not distract from the professional
portfolio.

## H. Site-wide image rules

-   Use WebP or AVIF where supported.
-   Provide meaningful alt text for informative images.
-   Use empty alt text for purely decorative images.
-   Use responsive image sizes and lazy loading below the fold.
-   Use consistent aspect ratios within each card group.
-   Use object positioning thoughtfully, especially for portraits.
-   Add subtle borders or backgrounds behind screenshots.
-   Provide captions where context is useful.
-   Never use AI-generated faces as if they were real photos of me,
    colleagues, clients, or students.
-   Never use screenshots containing private data, credentials, customer
    information, or confidential work.
-   Do not hotlink images from third-party websites. Store authorized
    assets locally.
-   If no real image exists, use a designed placeholder that clearly
    looks like a placeholder, not a fake project screenshot.

------------------------------------------------------------------------

# 12. IMAGE ASSET MANIFEST

Create these folders, but do not generate fake content to fill them. Use
placeholders in the UI until real assets are added.

``` text
public/
└── images/
    ├── profile/
    │   ├── elay-portrait-main.webp
    │   ├── elay-portrait-secondary.webp
    │   └── elay-casual.webp
    ├── workspace/
    │   ├── desk-wide.webp
    │   ├── desk-detail.webp
    │   ├── monitor-setup.webp
    │   └── laptop-work.webp
    ├── capabilities/
    │   ├── web-development.webp
    │   ├── cms-admin.webp
    │   ├── it-support.webp
    │   ├── customer-support.webp
    │   ├── digital-operations.webp
    │   ├── research-crm.webp
    │   ├── ai-workflow.webp
    │   ├── video-editing.webp
    │   └── teaching-accessibility.webp
    ├── projects/
    │   ├── freelance-apps/
    │   │   ├── cover.webp
    │   │   ├── screen-01.webp
    │   │   ├── screen-02.webp
    │   │   └── database-view.webp
    │   ├── accessifiers/
    │   │   ├── cover.webp
    │   │   ├── homepage.webp
    │   │   ├── website-admin.webp
    │   │   └── programs.webp
    │   ├── deaf-access-learning/
    │   │   ├── cover.webp
    │   │   ├── homepage.webp
    │   │   ├── learning-page.webp
    │   │   └── mobile-view.webp
    │   ├── blind-access-learning/
    │   │   ├── cover.webp
    │   │   ├── homepage.webp
    │   │   └── learning-page.webp
    │   ├── tech-for-fun/
    │   │   ├── cover.webp
    │   │   ├── classroom.webp
    │   │   ├── block-code.webp
    │   │   └── student-project.webp
    │   ├── skill-ni-juan/
    │   │   ├── cover.webp
    │   │   ├── editing-timeline.webp
    │   │   └── lesson-material.webp
    │   ├── ai-data-review/
    │   │   ├── cover.webp
    │   │   ├── review-workflow.webp
    │   │   └── quality-check.webp
    │   └── ai-builds/
    │       ├── cover.webp
    │       ├── app-screen.webp
    │       └── code-view.webp
    ├── websites/
    │   ├── accessifiers-site.webp
    │   ├── deaf-learning-site.webp
    │   ├── blind-learning-site.webp
    │   ├── wordpress-editor.webp
    │   ├── wix-studio-editor.webp
    │   └── elementor-editor.webp
    ├── development/
    │   ├── code-editor.webp
    │   ├── web-app-preview.webp
    │   ├── database-project.webp
    │   ├── github-project.webp
    │   └── mobile-responsive.webp
    ├── teaching/
    │   ├── tech-for-fun-session.webp
    │   ├── block-code-exercise.webp
    │   ├── student-game-project.webp
    │   ├── video-editing-class.webp
    │   └── lesson-material.webp
    ├── creative/
    │   ├── premiere-timeline.webp
    │   ├── after-effects-project.webp
    │   ├── capcut-project.webp
    │   ├── video-still-01.webp
    │   └── video-still-02.webp
    └── personal/
        ├── reading.webp
        ├── spanish.webp
        ├── running.webp
        ├── hiking.webp
        └── creative-hobby.webp
```

If a placeholder image path does not exist, show a styled placeholder or
omit the image gracefully. Never let broken image icons appear on the
live website.

------------------------------------------------------------------------

# 13. CONTACT SECTION

## Heading

**Have a project, a role, or an idea in mind?**

## Body copy

I'm open to connecting with people and teams working on useful digital
products, technology, operations, education, and creative projects. If
you think my background could be relevant to what you're building, I'd
be glad to hear from you.

## Contact actions

**Email:** `[ADD PUBLIC CONTACT EMAIL]`\
Do not invent an email address. Make the email CTA configurable.

**LinkedIn:** https://www.linkedin.com/in/elayism/

**Resume:**
https://drive.google.com/file/d/1DDlyfTHDfLefC8miPjum4U1hODuT0iJj/view?usp=drive_link

**Existing portfolio URL:** https://elayism.github.io/MyPortfolio

**Portfolio / personal handle:** elayism

**Voice introduction:** https://voca.ro/1dH8BsV7Nx7f

Only add GitHub if the correct public profile URL is verified. Do not
guess it from the username.

## Contact form

Optional. If implemented: - Name - Email - Subject - Message - Consent
notice - Clear success and error states - Spam protection - No form that
silently fails

If there is no backend or form provider, use a mailto link instead and
do not pretend the form sends messages.

------------------------------------------------------------------------

# 14. FOOTER

Suggested footer copy:

**Elay Sam De Guzman**\
Technology, digital operations, and creative problem-solving.

`elayism.log / continuously updating`

© \[CURRENT YEAR\] Elay Sam De Guzman. Built with curiosity and care.

Links: - LinkedIn - Resume - Email (once configured)

------------------------------------------------------------------------

# 15. OPTIONAL NOTES / JOURNAL SECTION

The personal brand concept can support a small notes section in the
future. Do not create fake articles or publish empty filler posts.

Possible categories: - Build Logs - Things I'm Learning - Notes on
Technology - Creative Experiments - Reading Notes - Small Discoveries

Possible post ideas (ideas only, not existing published work): 1. What I
learned building a database-backed application. 2. What technical
support taught me about communication. 3. Teaching programming through
Filipino Sign Language. 4. Learning to use AI coding assistants without
blindly trusting the output. 5. Moving between development, operations,
and customer support. 6. A changelog of skills I'm currently developing.

If no real posts exist, show a small "Notes are in progress" message or
hide the section.

------------------------------------------------------------------------

# 16. SEO & SOCIAL SHARING

## Suggested page title

Elay Sam De Guzman \| Web Development, Digital Operations & Technical
Support

## Suggested meta description

Elay Sam De Guzman is a Philippines-based technology and digital
operations professional with experience in web development, website
administration, IT support, customer service, CRM, AI-assisted
workflows, and technical education.

## Suggested keywords

-   Elay Sam De Guzman
-   Elay
-   elayism
-   Web Developer Philippines
-   Full-Stack Developer
-   WordPress Website Administrator
-   Wix Website Administrator
-   Technical Support
-   IT Support
-   Digital Operations
-   Customer Support
-   CRM
-   AI-assisted development
-   Accessibility technology
-   Video Editing Instructor

Do not keyword-stuff visible content.

## Social preview image

`/public/images/og/elayism-social-preview.webp`

Design a clean social card with: - Elay Sam De Guzman - "Technology ·
Digital Operations · Creative Problem-Solving" - A real portrait or
abstract visual identity - Consistent accent color

Do not use an unverified photo.

## Technical SEO

-   Semantic HTML.
-   One clear H1.
-   Logical H2/H3 hierarchy.
-   Descriptive page title and meta description.
-   Open Graph and Twitter/X card metadata.
-   Canonical URL should be configured only after the final domain is
    chosen.
-   Favicon and app icons.
-   Sitemap and robots.txt if supported by the chosen stack.
-   Descriptive image alt text.
-   Avoid duplicate metadata.
-   Add structured data only with accurate facts. A Person schema can
    include name, URL, and verified sameAs links. Do not invent address,
    employer, awards, or job title.

------------------------------------------------------------------------

# 17. INTERACTION & MOTION

Use motion to support the experience, not distract from it.

Suggested interactions: - Smooth anchor scrolling. - Subtle reveal
transitions as sections enter view. - Hover states on project cards. - A
restrained image lightbox for project galleries. - Project filters by
category. - A small "back to top" control. - Optional theme toggle only
if polished. - Optional animated text for the hero, but maintain
readability and respect reduced-motion preferences. - Small
version/changelog details as visual accents.

Accessibility: - Respect `prefers-reduced-motion`. - Keyboard-accessible
navigation and controls. - Visible focus states. - Good color
contrast. - Buttons must have accessible names. - Do not communicate
status using color alone. - Avoid auto-playing video or audio. - Ensure
mobile tap targets are comfortable.

------------------------------------------------------------------------

# 18. RESPONSIVE DESIGN

## Desktop

-   Strong hero composition with text and portrait/visual collage.
-   Wide project gallery with varied card sizes.
-   Clear section rhythm and whitespace.
-   Optional side navigation or sticky header.

## Tablet

-   Reduce grid columns.
-   Keep headings readable.
-   Avoid overly dense cards.
-   Keep imagery proportionate.

## Mobile

-   Single-column layout.
-   Compact accessible navigation.
-   Hero text first, image below or integrated.
-   Large readable typography.
-   Full-width CTAs where appropriate.
-   Avoid horizontal scrolling.
-   Project images must remain clear and correctly cropped.
-   Timeline should become a clean vertical stack.

------------------------------------------------------------------------

# 19. CONTENT DATA STRUCTURE

Keep projects, capabilities, experience, and links in structured data
files rather than hardcoding every card in the component markup.

Suggested:

``` text
src/
  app/
  components/
    layout/
    sections/
    cards/
    ui/
  data/
    profile.ts
    projects.ts
    experience.ts
    skills.ts
    links.ts
  lib/
  styles/
public/
  images/
```

Suggested project object:

``` ts
type Project = {
  id: string;
  title: string;
  category: string[];
  role?: string;
  period?: string;
  summary: string;
  details: string[];
  technologies: string[];
  image?: string;
  gallery?: string[];
  externalUrl?: string;
  externalLabel?: string;
  status: "public" | "case-study" | "personal-experiment";
  disclaimer?: string;
};
```

Keep project data accurate. Do not set a public URL unless it is
supplied in this document or later verified.

------------------------------------------------------------------------

# 20. CONTENT VERIFICATION CHECKLIST

Before launch, check every item.

## Identity

-   [ ] Display name is Elay.
-   [ ] Formal name is Elay Sam De Guzman.
-   [ ] Existing portfolio URL is correct.
-   [ ] LinkedIn URL is correct.
-   [ ] Public contact email has been supplied.
-   [ ] GitHub profile URL is verified before display.

## Work history

-   [ ] Freelance development is shown as approximately 2021-2024.
-   [ ] Freelance work is not mislabeled as WordPress.
-   [ ] Accessifiers role is Program Manager / Technology Specialist.
-   [ ] Accessifiers dates remain approximate unless confirmed.
-   [ ] Skill ni Juan is Video Editing Instructor in 2024.
-   [ ] Amicus is AI Training Data Associate.
-   [ ] Customer support/BPO role dates and employer names are not
    invented.
-   [ ] Netherlands outreach is not given an invented employer name or
    date.

## Education

-   [ ] Saint Vincent de Ferrer College is listed as Information
    Technology studies, 2020-2022.
-   [ ] Do not claim degree completion unless confirmed.
-   [ ] STEM Honor Student, 2018-2020.
-   [ ] TESDA credential wording is checked against the actual
    certificate.
-   [ ] Additional courses are listed only when exact names are
    verified.

## Skills

-   [ ] GoHighLevel is not described as advanced.
-   [ ] Zapier and Make are described as basic/familiar.
-   [ ] Do not add Shopify, Gorgias, Athenahealth, Entra ID, Intune,
    Active Directory, QuickBooks, or other unverified platforms.
-   [ ] Do not label every skill expert-level.

## Projects

-   [ ] Only actual screenshots are used.
-   [ ] No confidential data is visible.
-   [ ] Student images have permission or are anonymized.
-   [ ] Public project links are correct.
-   [ ] My individual contribution is not exaggerated.
-   [ ] No fake metrics or testimonials.

## Design and function

-   [ ] Responsive on mobile, tablet, and desktop.
-   [ ] No broken images.
-   [ ] All links work.
-   [ ] Contact action works.
-   [ ] No fake contact form.
-   [ ] Keyboard navigation works.
-   [ ] Contrast and focus states are accessible.
-   [ ] Reduced motion is respected.
-   [ ] SEO metadata is accurate.
-   [ ] Performance is acceptable.

------------------------------------------------------------------------

# 21. FINAL BUILD REQUEST TO KILO

Build the complete website now using this file as the content and
implementation brief.

Prioritize: 1. A memorable and polished visual identity based on "a
changelog of a life in progress." 2. Strong, clear writing that
communicates my broad background as one coherent professional story. 3.
A visually rich portfolio with generous image placement and real project
evidence. 4. Reusable components and structured data. 5. Responsive
behavior and accessibility. 6. Clean, maintainable code. 7. Accurate
content and transparent placeholders.

Do not stop after creating a wireframe. Implement the complete first
version with all sections, sample layout states, project cards, image
slots, navigation, responsive styling, and working interactions.

Where an image or detail is missing, create a graceful placeholder and
leave a clear TODO note for me. Do not fabricate the missing content.

The result should feel personal, polished, memorable, and credible. It
should make someone think:

**"This person can work across technology, people, and operations, and
knows how to turn ideas into practical work."**

------------------------------------------------------------------------

# 22. QUICK EDITS I STILL NEED TO PROVIDE

Use this as a final checklist after the first website build.

-   [ ] Main professional portrait.
-   [ ] Secondary/casual portrait.
-   [ ] Public contact email.
-   [ ] Confirmed public GitHub profile URL.
-   [ ] Exact dates and employer names for BPO/customer support roles,
    if I want them public.
-   [ ] Exact dates and details for Amicus.
-   [ ] Exact Accessifiers dates.
-   [ ] Verify the exact TESDA certificate title.
-   [ ] Exact names and links for Udemy courses/certificates.
-   [ ] Real screenshots of freelance apps and POS/inventory systems.
-   [ ] Confirm which client work can be shown publicly.
-   [ ] Confirm specific contribution to each Accessifiers-related
    website.
-   [ ] Real photos or materials from Tech for Fun, with consent.
-   [ ] Skill ni Juan teaching photos or editing examples.
-   [ ] Any personal project I want featured with a live demo or GitHub
    link.
-   [ ] Public Goodreads/profile links only if I decide to include them.
-   [ ] Final domain and hosting platform.

**End of build brief.**
