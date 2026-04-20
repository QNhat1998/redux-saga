# Design System Inspired by Claude (Anthropic)

## 1. Visual Theme & Atmosphere
Claude's interface is a literary salon reimagined as a product page — warm, unhurried, and quietly intellectual. The entire experience is built on a parchment-toned canvas (#f5f4ed) that deliberately evokes the feeling of high-quality paper rather than a digital surface.

### Key Characteristics:
- **Warm parchment canvas (#f5f4ed)** evoking premium paper, not screens.
- **Custom Anthropic type family**: Serif for headlines, Sans for UI, Mono for code.
- **Terracotta brand accent (#c96442)** — warm, earthy, deliberately un-tech.
- **Exclusively warm-toned neutrals** — every gray has a yellow-brown undertone.
- **Organic, editorial illustrations** replacing typical tech iconography.
- **Ring-based shadow system (0px 0px 0px 1px)** creating border-like depth.
- **Magazine-like pacing** with generous section spacing and serif-driven hierarchy.

## 2. Color Palette & Roles

### Primary
- **Anthropic Near Black (#141413)**: Primary text and dark-theme surface. Warm, olive-tinted.
- **Terracotta Brand (#c96442)**: Core brand color for primary CTA buttons and brand moments.
- **Coral Accent (#d97757)**: Lighter, warmer variant for text accents and secondary emphasis.

### Secondary & Accent
- **Error Crimson (#b53333)**: Deep, warm red for error states.
- **Focus Blue (#3898ec)**: Standard blue for input focus rings (only cool color).

### Surface & Background
- **Parchment (#f5f4ed)**: Primary page background. The emotional foundation.
- **Ivory (#faf9f5)**: Lightest surface for cards and elevated containers.
- **Pure White (#ffffff)**: Reserved for specific button surfaces.
- **Warm Sand (#e8e6dc)**: Button backgrounds and prominent interactive surfaces.
- **Dark Surface (#30302e)**: Dark-theme containers and elevated dark elements.

### Neutrals & Text
- **Charcoal Warm (#4d4c48)**: Button text on light warm surfaces.
- **Olive Gray (#5e5d59)**: Secondary body text.
- **Stone Gray (#87867f)**: Tertiary text, footnotes, metadata.
- **Dark Warm (#3d3d3a)**: Dark text links and emphasized secondary text.
- **Warm Silver (#b0aea5)**: Text on dark surfaces.

### Semantic & Accent Patterns
- **Border Cream (#f0eee6)**: Standard light-theme border.
- **Border Warm (#e8e6dc)**: Prominent borders and section dividers.
- **Ring Warm (#d1cfc5)**: Shadow ring color for button hover/focus.

## 3. Typography Rules

| Role | Font | Size | Weight | Line Height | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Heading** | Serif | 64px | 500 | 1.10 | Max impact, book-title presence |
| **Section Heading** | Serif | 52px | 500 | 1.20 | Feature section anchors |
| **Sub-heading** | Serif | 32px | 500 | 1.10 | Card titles, feature names |
| **Body Large** | Sans | 20px | 400 | 1.60 | Intro paragraphs |
| **Body Standard** | Sans | 16px | 400 | 1.60 | Standard body text |
| **Caption** | Sans | 14px | 400 | 1.43 | Metadata, descriptions |
| **Code** | Mono | 15px | 400 | 1.60 | Inline code, terminal |

### Principles
- **Serif for authority, sans for utility**: Serif (500 weight) for headlines; Sans for functional UI.
- **Relaxed body line-height (1.60)**: Creates a reading experience closer to a book.
- **Tight-but-not-compressed headings**: 1.10–1.30 line-height for serifs.

## 4. Component Stylings

### Buttons
- **Brand Terracotta**: Bg `#c96442`, Text `#faf9f5`, Radius 8-12px.
- **Warm Sand (Secondary)**: Bg `#e8e6dc`, Text `#4d4c48`, Shadow `0px 0px 0px 1px #d1cfc5`.
- **White Surface**: Bg `#ffffff`, Text `#141413`, Radius 12px.
- **Dark Primary**: Bg `#141413`, Text `#b0aea5`, Radius 12px.

### Cards & Containers
- **Background**: Ivory (#faf9f5) on light; Dark Surface (#30302e) on dark.
- **Radius Scale**: 8px (standard), 12px (inputs), 16px (featured), 32px (hero/media).
- **Shadow (Whisper)**: `rgba(0,0,0,0.05) 0px 4px 24px` for elevated content.

## 5. Layout Principles
- **Max Width**: 1200px, centered.
- **Section Spacing**: Generous (80px–120px) between major sections.
- **Section Alternation**: Pages alternate between Parchment light and Near Black dark sections to create a reading rhythm.

## 6. Depth & Elevation Philosophy
- **Level 1**: `1px solid #f0eee6` (standard containment).
- **Level 2 (Ring)**: `0px 0px 0px 1px` ring shadows using warm grays.
- **Level 3 (Whisper)**: `rgba(0,0,0,0.05) 0px 4px 24px` (feature cards).

## 7. Do's and Don'ts
- **DO**: Use Parchment (#f5f4ed) as the primary light background.
- **DO**: Use Serif (Georgia) at weight 500 for ALL headlines.
- **DO**: Maintain exclusively warm-toned neutrals.
- **DON'T**: Use cool blue-grays or sharp corners (< 6px).
- **DON'T**: Use bold (700+) on serifs; weight 500 is the limit.
- **DON'T**: Use pure white (#ffffff) as a page background.
