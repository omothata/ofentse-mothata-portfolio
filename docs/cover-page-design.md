# Home Page Design & Flow

## The Cover --- Portfolio Landing Page Specification

**File:** `cover-page-design.md`\
**Status:** Structure approved; selected copy and artwork details remain
to be finalised.\
**Related reference:** `portfolio-style-guide.md`

------------------------------------------------------------------------

## 1. Purpose

The Home page is the portfolio's opening comic-book cover and the
visitor's first introduction to the developer's work.

It should do three things quickly:

1.  Establish a memorable visual identity.
2.  Communicate who the developer is and what kind of work they do.
3.  Give visitors clear paths to explore experience, projects, skills
    and contact information.

This is not a conventional developer landing page with a portrait, a
headline and a row of technology badges. It should feel like the cover
of an original graphic novel, followed by a sequence of connected
panels.

## 2. Overall visual direction

**Chosen approach: Hybrid graphic novel.**

Combine expressive comic-book panels and dramatic artwork with
structured editorial layouts. The page should have personality without
becoming difficult to scan.

Use the portfolio's established palette: - Armour Green `#174D38` -
Goblin Purple `#302044` - Goblin Gold `#C6A943` - Shadow Black
`#101714` - Comic Ivory `#E9E5D9` - Metallic Sage `#A9B9A8`

Use Bebas Neue for cover lettering, Anton for section headings, Bangers
for occasional expressive callouts, Roboto for body copy and Roboto Mono
for metadata.

The shared navigation uses conventional labels: **Home, About Me,
Skills, Projects, Experience, Contact**. Comic-book titles are used as
section headings, not as a replacement for clear navigation.

## 3. Page flow at a glance

The page follows this exact order:

1.  **The Cover** --- dramatic hero illustration and introduction.
2.  **Behind the Mask** --- concise professional introduction in a
    speech panel.
3.  **The Alliances** --- short career timeline followed by an
    achievement showcase.
4.  **Experiments in the Lab** --- two featured project previews in an
    uneven layout.
5.  **The Arsenal** --- skills preview combining technology marks and
    equipment-inspired panels.
6.  **Your Move** --- closing contact panel.

The Experience preview intentionally appears before Projects and
receives the greatest emphasis after the introduction.

------------------------------------------------------------------------

## 4. Section specifications

### 4.1 The Cover --- hero

**Purpose:** Make a strong first impression and establish the
portfolio's visual identity.

**Composition** - A dramatic comic-book cover, not a standard developer
hero. - Main title / alias: **The Software Surgeon** is the current
working title. It is not yet final approved copy. - The developer's name
appears in the shared navigation and/or as a small cover byline. - A
concise tagline supports the title. - A clear primary CTA, such as
**Explore My Work**, directs visitors into the page. - The title may
overlap the artwork in a traditional comic-cover style, as long as it
does not obscure the main subject.

**Main illustration** - Follow the user's supplied visual reference: a
masked or armoured figure riding a glider in a dramatic pose. - Surround
the figure with an irregular, continuous smoke cloud. The smoke should
be an important part of the composition, not a small trail behind the
glider. - Use metallic emerald green and deep purple as the main smoke
colours, with restrained gold highlights. - Integrate scattered `1`s and
`0`s into the smoke/cloud so they appear embedded in the atmosphere.
They should not look like ordinary lines of text or a separate code
panel. - Use cinematic lighting, strong contrast, halftone/ink textures
and a printed-comic finish. - Preserve the reference's overall
figure/glider/smoke composition. Do not replace it with a generic
superhero silhouette, robot or conventional portrait. - Do not place the
personal avatar in the hero. The avatar is reserved for The Origin Story
and The Arsenal.

**Visual hierarchy** 1. Main figure and smoke composition. 2. Cover
title. 3. Tagline. 4. Primary CTA. 5. Small byline / issue-style
details, if they do not clutter the cover.

**Behaviour** - The CTA scrolls to the next meaningful section or to the
Projects preview. - The hero must remain legible and visually balanced
on mobile. Reposition and crop the artwork rather than shrinking all
text. - Any movement should be subtle and optional; do not make the
illustration a distracting animation. - Provide a useful text
alternative if the illustration communicates meaningful content. If it
is purely atmospheric, treat it as decorative.

**Implementation notes** - Use a custom illustration for the central
artwork. - Use HTML text for the title, tagline and CTA; do not bake
essential text into the image. - Use CSS for the cover frame,
typography, panel borders, halftone overlays, shadows and responsive
positioning. - Keep the artwork and text as separate layers so the
composition can adapt across viewports.

### 4.2 Behind the Mask --- professional introduction

**Purpose:** Introduce the developer in a human, approachable way
without turning the Home page into a biography.

**Layout** - Use a comic-style speech/dialogue panel. - The panel should
feel like a character's introduction, but the copy itself remains
professional. - Include the developer's name, the title **Software
Developer**, a concise introduction and a link to The Origin Story
page. - Keep the panel visually expressive but easy to read.

**Draft copy direction** A possible starting point is:

> I'm a software developer who enjoys solving complex problems,
> exploring how systems work and building practical solutions. I believe
> good software should be useful, reliable and thoughtfully engineered.

This is draft wording only and should be refined before implementation.

**Design notes** - Use Bangers only for a short opening phrase or small
callout, if needed. - Use Roboto for the actual introduction. - Avoid
putting the paragraph over a busy halftone background. - The speech
bubble should resize cleanly on narrow screens.

### 4.3 The Alliances --- Experience preview

**Purpose:** Show professional progression and demonstrate impact. This
is the most prominent Home page preview after the introduction.

**Confirmed layout: Hybrid** 1. A short career timeline. 2. A dedicated
achievement showcase.

**Part A: Short career timeline** - Give visitors a compact overview of
relevant professional and educational milestones. - Keep each entry
brief: role or milestone, organisation, dates and a short descriptor. -
The timeline is a preview, not a complete CV. - The current Derivco
Graduate Software Developer role is a key entry, with accurate dates and
status.

**Part B: Achievement showcase** - Feature a small number of strong,
evidence-based achievements. - Give each achievement a clear outcome,
concise explanation and appropriate technical context. - Use large
metrics selectively so the visitor can scan the impact quickly. - A
supported example is the in-memory cache that reduced dependency calls
to a high-traffic endpoint by **43%**. - Other achievements may be
selected from the developer's verified experience, but must preserve
accurate attribution and scope. Do not imply an individual result was
solely theirs if it was a team contribution.

**Calls to action** - Link to the full Experience page. - Provide a
clear Download CV action.

**Visual treatment** - The timeline can use a structured vertical or
horizontal sequence, depending on available space. - The achievement
area should have stronger visual weight than the timeline. - Use a
standout metric panel alongside readable explanatory text. - Avoid
turning every achievement into a separate oversized card.

### 4.4 Experiments in the Lab --- Projects preview

**Purpose:** Give visitors a quick view of selected things the developer
has built.

**Confirmed layout** - Show two featured projects. - Arrange them
asymmetrically: one larger feature panel and one smaller supporting
panel. - Both projects remain on the single Projects page; the Home
panels link to their corresponding sections there.

**Each preview may include** - Project image, screenshot or visual. -
Project name. - One- or two-sentence description. - Technologies used. -
Current status (for example: in progress or completed). - Link to the
relevant section on the Projects page.

**Content constraints** - The Personal Curriculum Builder is a candidate
featured project. - Its current implementation status must be described
honestly. System design and planned functionality must not be presented
as completed implementation. - The second featured project has not yet
been selected. Choose it from the developer's actual project inventory;
do not invent a finished project.

**Responsive behaviour** - Preserve the larger/smaller distinction on
wider screens. - Stack the panels on mobile in a logical reading
order. - Ensure screenshots remain legible and are not cropped in ways
that hide important interface details.

### 4.5 The Arsenal --- Skills preview

**Purpose:** Make the developer's technical toolkit recognisable at a
glance.

**Confirmed layout: Hybrid** - Combine comic-inspired equipment panels
with recognisable technology icons and labels. - The equipment metaphor
provides visual personality; the logos provide quick recognition.

**Skill groupings** - Languages. - Frameworks and libraries. -
Databases. - Cloud and infrastructure. - Development tools. -
Engineering practices.

**Design rules** - Use official or appropriately licensed technology
marks where available. - Do not use emoji as substitutes for actual
technology logos. - Keep labels visible; icons alone may be ambiguous. -
Avoid implying equal proficiency across all listed technologies. - The
personal illustrated avatar may appear in this section. - Link to the
full Skills page.

### 4.6 Your Move --- Contact

**Purpose:** End the page with a clear invitation to connect.

**Content** - A closing line, currently suggested as: **Every great idea
starts somewhere.** - Email. - LinkedIn. - GitHub. - CV access, if
useful here.

**Visual treatment** - Treat this as the final comic panel or closing
page beat. - Use a strong green or purple surface, ivory text and a
restrained gold accent. - Keep contact methods recognisable and directly
actionable. - Avoid a complicated contact form unless there is a real
need for one.

------------------------------------------------------------------------

## 5. Shared navigation and page transitions

The shared navigation appears across the entire site and uses
conventional labels: - Home - About Me - Skills - Projects -
Experience - Contact

The comic-style section names remain in page headings. This separation
lets the visual identity be expressive while keeping the site easy to
navigate for visitors unfamiliar with comic terminology.

Navigation should: - Indicate the current page. - Work with keyboard,
touch and pointer input. - Have visible focus states. - Remain usable on
narrow screens. - Avoid hover-only menus.

The Home page's internal links should direct visitors to the appropriate
dedicated page or relevant section.

## 6. Responsive behaviour

### Desktop

-   Use the 12-column grid.
-   Allow the hero artwork and title to overlap deliberately.
-   Keep the Experience section visually prominent.
-   Use the uneven two-project layout.
-   Give the Skills preview enough space for recognisable logos and
    labels.

### Tablet

-   Use the 8-column grid.
-   Reduce overlap and simplify decorative elements where needed.
-   Keep the hero's central figure and title readable.
-   Rebalance the timeline and achievement showcase if the desktop
    arrangement becomes cramped.

### Mobile

-   Use the 4-column grid.
-   Stack sections in the approved reading order.
-   Recompose the hero artwork; do not simply shrink the desktop cover.
-   Ensure the cover title and CTA remain readable and reachable.
-   Stack the Experience timeline and achievement showcase.
-   Stack the two project panels while preserving their order.
-   Use a compact Skills grid.
-   Keep the closing contact actions easy to tap.

## 7. Interaction and motion

Use subtle interactions: - Small panel lift or shadow shift on hover. -
Restrained transitions between sections. - Clear hover, focus, pressed
and disabled states. - Optional subtle hero atmosphere effects, only if
they do not compete with the illustration.

Do not: - Use constant movement or flashing. - Make content appear only
on hover. - force visitors to wait through animations. - rely on motion
to communicate essential information.

Respect `prefers-reduced-motion` and provide simple state changes when
reduced motion is enabled.

## 8. Content and accuracy rules

-   The Home page is a preview, not a substitute for the dedicated
    pages.
-   Keep the professional introduction short.
-   Put detailed personal background on The Origin Story page.
-   Put complete career history and expanded achievement descriptions on
    The Alliances / Experience page.
-   Put all project details on the single Projects page.
-   Keep the Skills page as the fuller technical inventory.
-   Use only supported career metrics and accurate project statuses.
-   Distinguish individual contributions from team outcomes.
-   Do not use placeholder projects or fabricated screenshots in the
    finished page.

## 9. Suggested build order

1.  Build the shared navigation and responsive page container.
2.  Implement the hero layout with placeholder artwork, real HTML title
    and CTA.
3.  Add the Behind the Mask speech panel.
4.  Build The Alliances timeline and achievement showcase.
5.  Add the two-panel Projects preview once both featured projects are
    confirmed.
6.  Build The Arsenal technology inventory.
7.  Add the Your Move contact panel.
8.  Replace placeholder hero artwork with the approved custom
    illustration.
9.  Add restrained interactions and motion.
10. Test responsiveness, keyboard navigation, contrast, reduced motion
    and content accuracy.

## 10. Decisions still open

The page structure and major visual direction are established. The
following details remain open and should not be treated as final: -
Whether **The Software Surgeon** is the final hero title. - The exact
hero tagline and final CTA wording. - The final placement and scale of
the cover title relative to the illustration. - The final copy for
Behind the Mask. - Which career milestones appear in the short
timeline. - Which achievements are selected for the showcase beyond the
verified 43% cache result. - The second featured project. - The final
contact closing line and which contact methods are displayed.

------------------------------------------------------------------------

**End of Home page design specification.**
