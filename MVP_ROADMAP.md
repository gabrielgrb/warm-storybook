# Warm Storybook — MVP Roadmap

## Current State vs. MVP Launch

This document analyzes the gaps between our current implementation and what's needed to launch as a real MVP that parents can use.

---

## ✅ What We Have (Implemented)

| Area | Status | Notes |
|------|--------|-------|
| 5 core screens with full UI | ✅ Done | Cover, Chronicle, New Memory, Growth, Milestones |
| Design system & tokens | ✅ Done | Colors, typography, shadows, paper texture |
| Sidebar navigation | ✅ Done | Desktop sidebar + mobile bottom nav |
| Routing (lazy-loaded) | ✅ Done | All 5 routes + wildcard redirect |
| Photo upload with preview | ✅ Done | Drag-and-drop + file picker |
| Growth chart (Canvas) | ✅ Done | Custom hand-drawn visualization |
| Milestone toggle & filter | ✅ Done | Category-based filtering |
| Card flip interaction | ✅ Done | CSS 3D transforms |
| Responsive layout | ✅ Done | Breakpoints at 1024/768/600px |
| Mock data | ✅ Done | 9 memories, 7 measurements, 6 milestones |

---

## 🔴 Critical Gaps (Must Fix Before Launch)

### 1. Data Persistence
**Gap:** All data lives in memory — refreshing the page resets everything.

**Solution Options:**
| Option | Effort | Best For |
|--------|--------|----------|
| `localStorage` | 🟢 Low (1 day) | Quick MVP, single device |
| Firebase Firestore | 🟡 Medium (3–4 days) | Multi-device sync, real-time |
| Supabase (PostgreSQL) | 🟡 Medium (3–4 days) | SQL data, auth included |

**Recommendation:** Start with **localStorage** for immediate persistence, then migrate to Firebase/Supabase in v1.1.

---

### 2. Authentication & User Accounts
**Gap:** No login, no user identity — anyone with the URL can see the data.

**What's needed:**
- Sign-up / Sign-in (email + password minimum)
- Route guards to protect all pages
- Tie all data to user accounts
- Optional: social login (Google) for ease of use

**Effort:** 2–3 days with Firebase Auth or Supabase Auth.

---

### 3. Photo Storage
**Gap:** Photos are stored as base64 Data URLs in memory. They won't persist and can't scale.

**What's needed:**
- Cloud storage for images (Firebase Storage, Cloudinary, or S3)
- Upload + compression pipeline
- Serve optimized images via CDN

**Effort:** 2–3 days.

---

### 4. Real Baby Profile Setup
**Gap:** Profile is hardcoded. Users can't set their baby's name, birth date, or photo.

**What's needed:**
- Onboarding flow (baby name, birth date, photo)
- Settings/profile edit page
- Support for multiple children (nice-to-have for v1.1)

**Effort:** 1–2 days.

---

## 🟡 Important Gaps (Should Fix for Launch)

### 5. Edit & Delete Entries
**Gap:** Users can create entries but cannot edit or delete them.

**What's needed:**
- Edit button on each Chronicle entry and Growth measurement
- Delete confirmation dialog
- Update DataService methods

**Effort:** 1 day.

---

### 6. Rich Text Editor
**Gap:** The entry body is a plain `<textarea>`. No formatting, no bold/italic.

**Solution Options:**
- [Quill](https://quilljs.com/) — lightweight, great defaults
- [TipTap](https://tiptap.dev/) — modern, extensible, Angular-friendly

**Effort:** 1–2 days.

---

### 7. Image Gallery / Lightbox
**Gap:** Clicking a photo in the Chronicle doesn't open a full-size view.

**What's needed:**
- Modal lightbox with dark overlay (per PRD: black bg, 90% opacity)
- Navigation between photos in an entry
- Pinch-to-zoom on mobile

**Effort:** 1 day.

---

### 8. Height Chart
**Gap:** Growth Chart only visualizes weight. Height is in the table but not charted.

**What's needed:**
- Second chart or toggle (Weight/Height)
- Dual-axis chart option

**Effort:** 0.5 days.

---

## 🟢 Nice-to-Haves (Post-Launch)

| Feature | Description | Effort |
|---------|-------------|--------|
| PDF Export | Export the storybook as a printable PDF keepsake | 3–4 days |
| Sharing | Generate shareable links for family members | 2–3 days |
| Multiple Children | Support for siblings with profile switcher | 2 days |
| Push Notifications | Monthly "time to log!" reminders | 1–2 days |
| AI Story Assist | Auto-generate poetic descriptions from photos | 2–3 days |
| Dark Mode | Alternative "candlelight" dark palette | 1 day |
| PWA | Offline support + "Add to Home Screen" | 1–2 days |
| i18n | Multi-language support (Portuguese, Spanish, etc.) | 2–3 days |

---

## 🚀 Recommended MVP Launch Plan

### Phase 1: Persistence (3–4 days)
- [ ] Add localStorage persistence for all data
- [ ] Profile setup flow (baby name + birth date)
- [ ] Edit & delete entries

### Phase 2: Auth + Cloud (4–5 days)
- [ ] Firebase Auth (email + Google login)
- [ ] Route guards
- [ ] Firebase Firestore for data
- [ ] Firebase Storage for photos

### Phase 3: Polish (2–3 days)
- [ ] Photo lightbox modal
- [ ] Rich text editor for entries
- [ ] Height chart toggle
- [ ] Loading states & error handling
- [ ] SEO meta tags per page
- [ ] Favicon & Open Graph image

### Phase 4: Launch 🎉
- [ ] Deploy to Firebase Hosting / Vercel / Netlify
- [ ] Set up custom domain
- [ ] Analytics (Google Analytics or Plausible)
- [ ] User feedback mechanism

---

## Timeline Estimate

| Phase | Duration | Cumulative |
|-------|----------|------------|
| Phase 1: Persistence | 3–4 days | 3–4 days |
| Phase 2: Auth + Cloud | 4–5 days | 7–9 days |
| Phase 3: Polish | 2–3 days | 9–12 days |
| Phase 4: Launch | 1 day | **10–13 days** |

**Estimated time to launchable MVP: ~2 weeks of development.**
