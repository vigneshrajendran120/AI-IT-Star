# Design Guidelines: AI IT Startup Platform

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern tech platforms (Linear, Vercel, Stripe, OpenAI) that balance sophistication with clarity. This AI IT services platform requires enterprise trust signals while showcasing technical innovation.

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - for UI, body text, data displays
- Accent: Space Grotesk (via Google Fonts) - for headings, hero text

**Type Scale:**
- Hero: text-6xl to text-7xl, font-bold, tracking-tight
- Page Titles: text-4xl to text-5xl, font-bold
- Section Headers: text-3xl, font-semibold
- Subsections: text-xl to text-2xl, font-semibold
- Body: text-base to text-lg, font-normal
- Captions/Labels: text-sm, font-medium
- Code/Technical: text-sm, font-mono

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 consistently
- Micro spacing: gap-2, p-2 (component internals)
- Component padding: p-4, p-6 (cards, buttons)
- Section spacing: py-12, py-16, py-20 (vertical rhythm)
- Container gaps: gap-8, gap-12 (between major elements)

**Grid Structure:**
- Max container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Content sections: max-w-6xl
- Text-focused content: max-w-4xl
- Chat interface: max-w-3xl centered

## Core Page Structures

### Landing/Marketing Page
**Hero Section (80vh):**
- Split layout: 60% text content (left), 40% visual/demo (right) on desktop
- Large hero headline with gradient text treatment on key words
- Subheading with value proposition
- Dual CTA buttons (primary + secondary outlined)
- Trust indicators below CTAs: "Trusted by X companies" with company logos grid (4-6 logos, grayscale with opacity-60)
- Background: Subtle animated gradient mesh or technical grid pattern

**AI Capabilities Section:**
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Each capability card: 
  - Icon (64x64) from Heroicons
  - Title (text-xl font-semibold)
  - Description (text-base)
  - Hover effect: translate-y-[-4px] with shadow increase
- 6 capability cards minimum

**Live Demo/Interactive Section:**
- Embedded mini chat interface preview (max-w-2xl centered)
- Sample conversation showing AI assistant capabilities
- "Try it yourself" CTA leading to signup

**Services Breakdown:**
- Two-column alternating layout
- Service feature + accompanying screenshot/diagram
- 4-6 services showcased

**Social Proof Section:**
- Testimonial cards: grid-cols-1 md:grid-cols-2 gap-6
- Each card: client quote, name, company, role
- 4 testimonials minimum

**Pricing/Contact CTA:**
- Full-width section with centered content
- Prominent headline + supporting text
- Contact form preview OR direct "Schedule Demo" CTA
- Background with subtle pattern overlay

**Footer:**
- Four-column layout: Company, Product, Resources, Legal
- Newsletter signup form (single row: email input + submit)
- Social links (GitHub, LinkedIn, Twitter)
- Copyright and additional trust badges

### Dashboard (Authenticated Users)
**Layout Structure:**
- Fixed sidebar (w-64) on desktop, collapsible on mobile
- Main content area with top navigation bar (h-16)
- Sidebar navigation with icons + labels

**Sidebar Navigation:**
- Logo at top (p-6)
- Navigation items: py-3 px-4, hover states with subtle background
- Active state with accent border-l-4
- Sections: Chat, History, Profile, Settings
- Admin section (conditional) with divider

**Chat Interface:**
- Messages container: max-h-[calc(100vh-200px)] overflow-y-auto
- User messages: ml-auto, max-w-[70%], rounded-lg p-4
- Assistant messages: mr-auto, max-w-[70%], rounded-lg p-4
- Message bubbles with distinct styling (avoid color mentions, use border/shadow differentiation)
- Timestamp below each message (text-xs)

**Input Area:**
- Sticky bottom: position-sticky bottom-0
- Textarea with rounded-lg border, p-4
- Send button (icon + text) positioned absolute right
- Character counter (text-xs) if needed
- File attachment icon (for future expansion)

**Chat History Sidebar/Panel:**
- List of previous conversations
- Each item: truncated title, timestamp, preview text
- Grouped by time: "Today", "Yesterday", "Last 7 days"
- Search/filter input at top

### Admin Panel
**Dashboard Overview:**
- Stats grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- Stat cards: Total Users, Active Sessions, Messages Today, Pending Contacts
- Each card: large number (text-3xl font-bold), label, trend indicator

**Data Tables:**
- Responsive tables with horizontal scroll on mobile
- Header row: sticky top-0
- Alternating row backgrounds for readability
- Action buttons (View, Edit, Delete) in final column
- Pagination controls at bottom

**User Management:**
- Table columns: Avatar, Name, Email, Role, Join Date, Last Active, Actions
- Quick filters: All, Admins, Active Users
- Search bar with icon

**Contact Submissions:**
- Card-based layout for better readability
- Each submission: Subject badge, name/email, message preview, timestamp
- Status indicators: New (badge), Read, Replied
- Expandable view for full message

## Component Library

### Navigation
**Top Navigation Bar:**
- Fixed header with backdrop-blur effect when scrolling
- Logo (left), nav links (center), auth buttons (right)
- Mobile: hamburger menu transforming to overlay

**Sidebar Navigation:**
- Fixed position with smooth animations
- Grouped navigation items with subtle dividers
- Icon-first design with text labels
- Collapse functionality for focused work

### Forms
**Input Fields:**
- Consistent height: h-12
- Rounded corners: rounded-lg
- Padding: px-4
- Focus ring with offset
- Labels: text-sm font-medium mb-2
- Error states with message below (text-sm)

**Buttons:**
- Primary: px-6 py-3 rounded-lg font-medium
- Secondary: border-2 px-6 py-3 rounded-lg
- Icon buttons: p-3 rounded-full
- Disabled state: opacity-50 cursor-not-allowed
- Loading state: spinner icon + reduced opacity

**Contact Form:**
- Two-column grid for Name/Email
- Full-width fields for Company, Subject (dropdown), Message (textarea)
- Subject options as custom select with icons
- Character counter for message field
- Submit button with icon (send/arrow)

### Cards
**Feature Cards:**
- Rounded-xl border with subtle shadow
- Padding: p-6 to p-8
- Icon container at top (h-12 w-12)
- Content hierarchy: icon → title → description
- Hover state: subtle lift and shadow increase

**Chat Message Cards:**
- Rounded-lg with appropriate padding (p-4)
- Markdown rendering support for code blocks
- Code snippets with syntax highlighting placeholder
- Copy button for code blocks

**Dashboard Stat Cards:**
- Large number display with supporting label
- Trend indicator (arrow up/down with percentage)
- Background with subtle gradient treatment
- Icon in corner (optional, low opacity)

### Data Display
**Tables:**
- Clean header with border-b
- Row height: h-16 for comfortable scanning
- Hover states on rows
- Sortable columns with icon indicators
- Responsive: card view on mobile

**Badges:**
- Inline status indicators: px-3 py-1 rounded-full text-xs font-medium
- Role badges, status labels, category tags
- Size variants: small (px-2 py-0.5 text-xs), medium (default), large (px-4 py-2)

### Overlays
**Modals:**
- Centered overlay with backdrop blur
- Max-width: max-w-2xl
- Padding: p-6 to p-8
- Close button (top-right, absolute)
- Header, content, footer sections clearly divided

**Toasts/Notifications:**
- Fixed position: top-4 right-4
- Slide-in animation from right
- Auto-dismiss after 5 seconds
- Icon + message + close button
- Types: success, error, warning, info (differentiated by icon)

## Images

**Hero Section Image:**
- Large featured image showing: Modern tech workspace, developers collaborating, or abstract AI visualization
- Position: Right side of hero (40% width on desktop)
- Treatment: Rounded corners (rounded-2xl), subtle shadow
- Fallback: Animated gradient or particle system

**Service Screenshots:**
- Dashboard screenshots showing the AI chat interface in action
- Mockup style presentations with device frames
- Placed in alternating service sections

**Trust Logos:**
- Client/partner company logos in grayscale
- Grid display: 4-6 logos, evenly spaced
- Located below hero CTAs

**Team/About Section (if included):**
- Professional headshots in circular frames (rounded-full)
- Grid layout for team members
- Consistent sizing and treatment

## Animations & Interactions

**Minimal Animation Strategy:**
- Fade-in on scroll for sections (intersection observer)
- Smooth page transitions
- Button hover states: subtle scale or shadow change
- Modal/overlay entrance: fade + slight scale
- Chat messages: slide-in from appropriate side
- NO complex scroll-driven animations
- NO parallax effects

## Accessibility Standards

- Semantic HTML throughout (nav, main, article, section, aside)
- ARIA labels on all interactive elements
- Keyboard navigation support (focus visible states)
- Skip to main content link
- Form labels properly associated with inputs
- Color contrast ratios meeting WCAG AA standards (handled in theming)
- Alt text for all images
- Consistent focus indicators: ring-2 ring-offset-2

## Responsive Breakpoints

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Single column on mobile, multi-column on desktop
- Collapsible sidebar on mobile (hamburger menu)
- Stacked form fields on mobile, grid on desktop
- Horizontal scroll tables on mobile with sticky first column

This design system creates a professional, trustworthy AI IT services platform that balances modern aesthetics with functional clarity—perfect for enterprise clients seeking innovative technical solutions.