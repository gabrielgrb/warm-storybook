# Warm Storybook — Implementation Documentation

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    App Root                          │
│  ┌──────────┐  ┌─────────────────────────────────┐  │
│  │ Sidebar  │  │         Router Outlet            │  │
│  │   Nav    │  │  ┌─────────────────────────────┐ │  │
│  │          │  │  │    Page Components           │ │  │
│  │ • Cover  │  │  │  (Cover, Chronicle, etc.)    │ │  │
│  │ • Chroni │  │  │                              │ │  │
│  │ • Growth │  │  └─────────────────────────────┘ │  │
│  │ • Gallery│  │                                   │  │
│  │          │  │                                   │  │
│  │ [Write]  │  │                                   │  │
│  └──────────┘  └─────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
         │                      │
         ▼                      ▼
  ┌─────────────┐      ┌──────────────┐
  │ app.routes   │      │ DataService  │
  │ (lazy load)  │      │ (in-memory)  │
  └─────────────┘      └──────────────┘
```

**Pattern:** Standalone Angular components with lazy-loaded routes. No NgModules. All data flows through a singleton `DataService`.

---

## Design System

### Design Tokens (`styles.css`)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#8B5E3C` | Buttons, active states, headings |
| `--color-bg` | `#F9F5F0` | Page background (aged paper) |
| `--color-surface` | `#FFFFFF` | Cards, inputs, photo borders |
| `--color-text` | `#2C2C2C` | Primary reading text |
| `--color-muted` | `#8D8D8D` | Dates, captions, metadata |
| `--color-accent` | `#C4A484` | Highlights, stitch line, borders |
| `--color-gold` | `#D4A853` | Milestone badges |
| `--shadow-lifted` | `0 10px 30px -10px rgba(60,40,30,.15)` | "Lifted paper" depth |

### Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Headings | Playfair Display | 700 / Italic | 32–48px |
| Body | Lora | 400 | 16–18px |
| Handwritten | Caveat | 500 | 24px |
| Metadata | Lato | 400 | 13px |

### Paper Grain Texture

Applied via `body::before` using an inline SVG `feTurbulence` filter at 3% opacity — avoids any external image dependency.

---

## Screen Implementations

### 1. The Cover (Dashboard)

**Route:** `/` · **Component:** `CoverComponent`

| Element | Implementation |
|---------|---------------|
| Hero Image | CSS `rotate(-2deg)`, hover → `rotate(0) scale(1.02)`, white border frame |
| Chapter Header | Playfair Display 2.8rem, color `--color-primary` |
| Stats Card | 3-column grid, values in Caveat (handwritten feel) |
| Navigation Ribbons | 3-column card grid with arrow hover-slide animation |
| Recent Entries | 3-column card grid with photo zoom-on-hover |

### 2. The Chronicle (Timeline)

**Route:** `/chronicle` · **Component:** `ChronicleComponent`

| Element | Implementation |
|---------|---------------|
| Stitch Line | `border-left: 2px dotted #C4A484` via `::before` pseudo-element |
| Date Markers | 12px filled circles with ring shadow, positioned absolutely |
| Drop-Cap | First letter floated left, Playfair Display 3.5rem |
| Photo Frames | 8px white padding, slight random rotation, hover → straighten |
| Milestone Badge | Gold star icon next to title for milestone entries |
| Chapters | Memories grouped by chapter with heading separators |

### 3. New Memory (Entry Creator)

**Route:** `/new-memory` · **Component:** `NewMemoryComponent`

| Element | Implementation |
|---------|---------------|
| Split Layout | CSS Grid `1fr 1fr` — editor left, upload right |
| Title Input | Border-bottom only, Playfair Display Italic placeholder |
| Text Area | Paper-textured background, no toolbar, focus ring |
| Date Picker | Native HTML date input with custom calendar icon |
| Milestone Toggle | Custom CSS toggle switch (no JS library) |
| Photo Dropzone | HTML5 Drag & Drop API, dashed `#C4A484` border |
| Polaroid Previews | Random rotation `±3deg`, hover → straighten, remove button |
| Save Flow | Adds to `DataService`, navigates to Chronicle |

### 4. Growth Chart (Measurements)

**Route:** `/growth` · **Component:** `GrowthComponent`

| Element | Implementation |
|---------|---------------|
| Chart | HTML5 Canvas (no external library), faint blue grid lines |
| Data Line | Hand-drawn effect via random jitter on data points |
| Data Points | Unfilled circles with 2px stroke |
| Measurement Log | CSS Grid table with notebook-style ruled lines |
| Add Form | Inline card form, toggled via "+ Log New" ghost button |

### 5. Milestone Gallery

**Route:** `/milestones` · **Component:** `MilestonesComponent`

| Element | Implementation |
|---------|---------------|
| Filter Bar | Text buttons with pen-stroke underline (gradient CSS) |
| Polaroid Cards | White chin area, square image crop, Caveat caption |
| Hover Effect | `translateY(-5px)` + deeper shadow |
| Card Flip | CSS 3D `rotateY(180deg)` with `preserve-3d` + `backface-visibility` |
| Back Content | Title, category badge, description, date |

---

## Data Layer

### Models (`data.models.ts`)

| Model | Key Fields |
|-------|-----------|
| `Memory` | id, title, body, date, photos[], isMilestone, milestoneCategory, chapter, chapterTitle |
| `Measurement` | id, date, weightKg, heightCm, headCm, notes |
| `Milestone` | id, name, date, description, category, imageUrl |
| `BabyProfile` | name, birthDate, currentChapter, chapterTitle, chapterQuote, latestWeight, latestHeight, heroImage |

### DataService (`data.service.ts`)

| Method | Returns |
|--------|---------|
| `getProfile()` | `BabyProfile` |
| `getMemories()` | `Memory[]` sorted newest-first |
| `getMemoriesByChapter()` | `Map<string, Memory[]>` grouped by chapter |
| `addMemory(memory)` | void — appends to in-memory array |
| `getMeasurements()` | `Measurement[]` sorted chronologically |
| `addMeasurement(m)` | void — appends + updates profile |
| `getMilestones(category?)` | `Milestone[]` with optional filter |
| `getBabyAgeString()` | `string` like "6m 12d" |

**Pre-loaded with 9 memories, 7 measurements, and 6 milestones** matching the Stitch PRD sample content.

---

## Responsive Behavior

| Breakpoint | Layout Change |
|------------|--------------|
| `> 1024px` | Full sidebar (260px) + content |
| `768–1024px` | Narrower sidebar (220px) |
| `< 768px` | Sidebar → bottom tab bar, stacked layouts, single-column grids |
