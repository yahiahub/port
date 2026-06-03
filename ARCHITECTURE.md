# Mohammed Yahia Portfolio — System Architecture Document

## 1. SYSTEM OVERVIEW

```
┌─────────────────────────────────────────────────────────┐
│                    Vercel (Deployment)                    │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Next.js 15 App Router                │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │  │
│  │  │  Public   │ │  Admin   │ │     API Routes   │  │  │
│  │  │  Routes   │ │  Routes  │ │  (Next.js API)   │  │  │
│  │  └──────────┘ └──────────┘ └──────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
│                          │                               │
│                          ▼                               │
│  ┌───────────────────────────────────────────────────┐  │
│  │                  Supabase                         │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │  │
│  │  │   Auth   │ │    DB    │ │    Storage        │  │  │
│  │  │ (Supabase│ │(Postgres)│ │ (Images/Videos)   │  │  │
│  │  │   Auth)  │ │          │ │                   │  │  │
│  │  └──────────┘ └──────────┘ └──────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 2. TECHNOLOGY STACK

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 15 (App Router) | React framework with SSR/SSG |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Utility-first CSS |
| UI Components | ShadCN UI | Accessible component library |
| Animations | Framer Motion | Page transitions, micro-interactions |
| Icons | Lucide Icons | Consistent icon set |
| Backend | Supabase | BaaS: Auth, DB, Storage |
| Database | PostgreSQL (via Supabase) | Relational data |
| Auth | Supabase Auth | Email/password + OAuth |
| Storage | Supabase Storage | Media files |
| Deployment | Vercel | Hosting + Analytics |
| SEO | Next.js Metadata API | Dynamic metadata |

## 3. FOLDER STRUCTURE

```
port/
├── .env.local                          # Environment variables
├── .env.example                        # Example env vars
├── next.config.ts                      # Next.js configuration
├── tailwind.config.ts                  # Tailwind configuration
├── tsconfig.json                       # TypeScript config
├── components.json                     # ShadCN UI config
├── package.json                        # Dependencies
├── ARCHITECTURE.md                     # This document
│
├── public/
│   ├── images/                         # Static images
│   │   ├── hero/                       # Hero section assets
│   │   ├── about/                      # About section images
│   │   ├── projects/                   # Project thumbnails
│   │   └── blog/                       # Blog featured images
│   ├── fonts/                          # Custom fonts
│   ├── resume.pdf                      # Downloadable resume
│   └── favicon.ico                     # Site favicon
│
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── layout.tsx                  # Root layout
│   │   ├── page.tsx                    # Homepage
│   │   ├── not-found.tsx               # 404 page
│   │   ├── error.tsx                   # Error boundary
│   │   ├── loading.tsx                 # Loading state
│   │   ├── globals.css                 # Global styles
│   │   │
│   │   ├── (public)/                   # Public routes group
│   │   │   ├── layout.tsx              # Public layout (navbar, footer)
│   │   │   ├── about/page.tsx          # About page
│   │   │   ├── services/page.tsx       # Services page
│   │   │   ├── services/[slug]/page.tsx # Service detail
│   │   │   ├── portfolio/page.tsx      # Portfolio grid
│   │   │   ├── portfolio/[slug]/page.tsx # Project detail
│   │   │   ├── blog/page.tsx           # Blog index
│   │   │   ├── blog/[slug]/page.tsx    # Blog article
│   │   │   ├── blog/category/[slug]/page.tsx # Blog by category
│   │   │   ├── blog/tag/[slug]/page.tsx # Blog by tag
│   │   │   ├── contact/page.tsx        # Contact page
│   │   │   └── search/page.tsx         # Search results
│   │   │
│   │   ├── (admin)/                    # Admin routes group
│   │   │   ├── layout.tsx              # Admin layout (sidebar)
│   │   │   ├── login/page.tsx          # Admin login
│   │   │   ├── dashboard/page.tsx      # Dashboard overview
│   │   │   ├── dashboard/projects/
│   │   │   │   ├── page.tsx            # Project list
│   │   │   │   ├── new/page.tsx        # Create project
│   │   │   │   └── [id]/page.tsx       # Edit project
│   │   │   ├── dashboard/blog/
│   │   │   │   ├── page.tsx            # Blog posts list
│   │   │   │   ├── new/page.tsx        # New post
│   │   │   │   └── [id]/page.tsx       # Edit post
│   │   │   ├── dashboard/services/
│   │   │   │   ├── page.tsx            # Services list
│   │   │   │   └── [id]/page.tsx       # Edit service
│   │   │   ├── dashboard/messages/page.tsx  # Messages inbox
│   │   │   ├── dashboard/media/page.tsx     # Media library
│   │   │   ├── dashboard/analytics/page.tsx # Analytics
│   │   │   └── dashboard/settings/page.tsx  # Settings
│   │   │
│   │   └── api/                        # API routes
│   │       ├── auth/
│   │       │   └── callback/route.ts   # Auth callback
│   │       ├── projects/
│   │       │   ├── route.ts            # GET/POST projects
│   │       │   └── [id]/route.ts       # GET/PUT/DELETE project
│   │       ├── blog/
│   │       │   ├── route.ts            # GET/POST blog posts
│   │       │   └── [id]/route.ts       # GET/PUT/DELETE post
│   │       ├── services/
│   │       │   ├── route.ts            # GET/POST services
│   │       │   └── [id]/route.ts       # GET/PUT/DELETE service
│   │       ├── messages/
│   │       │   └── route.ts            # POST message
│   │       ├── media/
│   │       │   └── route.ts            # Upload/delete media
│   │       ├── contact/
│   │       │   └── route.ts            # Contact form handler
│   │       └── newsletter/
│   │           └── route.ts            # Newsletter subscription
│   │
│   ├── components/                     # Shared components
│   │   ├── ui/                         # ShadCN UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── avatar.tsx
│   │   │   └── ... (shadcn generated)
│   │   │
│   │   ├── layout/                     # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── AdminSidebar.tsx
│   │   │   ├── MobileDrawer.tsx
│   │   │   └── ScrollProgress.tsx
│   │   │
│   │   ├── home/                       # Homepage sections
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── PortfolioSection.tsx
│   │   │   ├── BlogSection.tsx
│   │   │   └── ContactSection.tsx
│   │   │
│   │   ├── portfolio/                  # Portfolio components
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectGrid.tsx
│   │   │   ├── ProjectFilter.tsx
│   │   │   ├── ProjectModal.tsx
│   │   │   ├── ProjectGallery.tsx
│   │   │   └── RelatedProjects.tsx
│   │   │
│   │   ├── blog/                       # Blog components
│   │   │   ├── BlogCard.tsx
│   │   │   ├── BlogGrid.tsx
│   │   │   ├── BlogFeatured.tsx
│   │   │   ├── BlogFilters.tsx
│   │   │   ├── TableOfContents.tsx
│   │   │   ├── ReadingProgress.tsx
│   │   │   ├── ShareButtons.tsx
│   │   │   └── NewsletterForm.tsx
│   │   │
│   │   ├── services/                   # Service components
│   │   │   ├── ServiceCard.tsx
│   │   │   └── ServiceGrid.tsx
│   │   │
│   │   ├── contact/                    # Contact components
│   │   │   ├── ContactForm.tsx
│   │   │   └── ContactInfo.tsx
│   │   │
│   │   ├── admin/                      # Admin components
│   │   │   ├── StatCard.tsx
│   │   │   ├── ActivityFeed.tsx
│   │   │   ├── RichTextEditor.tsx
│   │   │   ├── ImageUploader.tsx
│   │   │   ├── MediaLibrary.tsx
│   │   │   ├── SEOMetadata.tsx
│   │   │   └── DataTable.tsx
│   │   │
│   │   └── shared/                     # Shared components
│   │       ├── ThemeToggle.tsx
│   │       ├── CommandMenu.tsx
│   │       ├── SearchDialog.tsx
│   │       ├── AnimatedCounter.tsx
│   │       ├── ParticleBackground.tsx
│   │       ├── EngineeringGrid.tsx
│   │       ├── FloatingIcons.tsx
│   │       ├── SectionReveal.tsx
│   │       └── LoadingSpinner.tsx
│   │
│   ├── hooks/                          # Custom React hooks
│   │   ├── useTheme.ts
│   │   ├── useScrollPosition.ts
│   │   ├── useParallax.ts
│   │   ├── useInView.ts
│   │   ├── useMediaQuery.ts
│   │   ├── useDebounce.ts
│   │   └── useSupabase.ts
│   │
│   ├── lib/                            # Utility functions
│   │   ├── supabase/
│   │   │   ├── client.ts               # Browser client
│   │   │   ├── server.ts               # Server client
│   │   │   ├── admin.ts                # Admin client (service role)
│   │   │   └── middleware.ts           # Auth middleware helper
│   │   ├── utils.ts                    # General utilities
│   │   ├── animations.ts               # Framer Motion variants
│   │   ├── constants.ts                # Site constants
│   │   └── validations.ts             # Form validation schemas
│   │
│   ├── types/                          # TypeScript definitions
│   │   ├── database.ts                 # Supabase DB types
│   │   ├── project.ts                  # Project types
│   │   ├── blog.ts                     # Blog types
│   │   ├── service.ts                  # Service types
│   │   ├── contact.ts                  # Message types
│   │   └── common.ts                   # Shared types
│   │
│   └── middleware.ts                   # Next.js middleware (auth)
│
└── supabase/
    ├── migrations/                     # Database migrations
    │   └── 00001_initial_schema.sql    # Initial schema
    └── seed.sql                        # Seed data
```

## 4. DATABASE ERD

```
┌──────────────────┐       ┌─────────────────────┐
│     users        │       │    projects          │
├──────────────────┤       ├─────────────────────┤
│ id (UUID) PK     │       │ id (UUID) PK        │
│ email (unique)   │       │ title (text)         │
│ name (text)      │       │ slug (unique text)   │
│ avatar_url (text)│       │ description (text)   │
│ role (enum)      │       │ content (text)       │
│ created_at       │       │ thumbnail (text)     │
│ updated_at       │       │ images (jsonb)       │
└──────────────────┘       │ gallery (jsonb)      │
                           │ video_demo (text)    │
┌──────────────────┐       │ github_link (text)   │
│   categories     │       │ external_link (text) │
├──────────────────┤       │ technologies (jsonb) │
│ id (UUID) PK     │       │ challenges (text)    │
│ name (text)      │       │ results (text)       │
│ slug (unique)    │       │ featured (boolean)   │
│ type (text)      │       │ category_id (UUID FK)│──┐
│ description (txt)│       │ published (boolean)  │  │
│ created_at       │       │ published_at (timest)│  │
└──────────────────┘       │ created_at           │  │
                           │ updated_at           │  │
┌──────────────────┐       └─────────────────────┘  │
│    tags          │                                  │
├──────────────────┤       ┌─────────────────────┐  │
│ id (UUID) PK     │       │  project_tags       │  │
│ name (text)      │       ├─────────────────────┤  │
│ slug (unique)    │       │ project_id (UUID FK)│──┼──┐
│ created_at       │       │ tag_id (UUID FK)    │──┼──┼──┐
└──────────────────┘       └─────────────────────┘  │  │  │
                                                     │  │  │
┌──────────────────┐       ┌─────────────────────┐  │  │  │
│  blog_posts      │       │  blog_post_tags     │  │  │  │
├──────────────────┤       ├─────────────────────┤  │  │  │
│ id (UUID) PK     │       │ post_id (UUID FK)   │──┘  │  │
│ title (text)     │       │ tag_id (UUID FK)    │─────┘  │
│ slug (unique)    │       └─────────────────────┘        │
│ excerpt (text)   │                                      │
│ content (text)   │       ┌─────────────────────┐        │
│ featured_image   │       │  services           │        │
│ category_id (FK) │──┐    ├─────────────────────┤        │
│ author_id (FK)   │  │    │ id (UUID) PK        │        │
│ published (bool) │  │    │ title (text)         │        │
│ draft (bool)     │  │    │ slug (unique text)   │        │
│ scheduled (bool) │  │    │ description (text)   │        │
│ scheduled_at (ts)│  │    │ content (text)       │        │
│ seo_title (text) │  │    │ icon_name (text)     │        │
│ seo_desc (text)  │  │    │ image (text)         │        │
│ canonical_url    │  │    │ features (jsonb)     │        │
│ reading_time (int)│  │    │ order_index (int)    │        │
│ view_count (int) │  │    │ published (boolean)  │        │
│ created_at       │  │    │ created_at           │        │
│ updated_at       │  │    │ updated_at           │        │
│ published_at     │  │    └─────────────────────┘        │
└──────────────────┘  │                                   │
                      │    ┌─────────────────────┐        │
┌──────────────────┐  │    │     messages         │        │
│  blog_categories │  │    ├─────────────────────┤        │
├──────────────────┤  │    │ id (UUID) PK         │        │
│ id (UUID) PK     │  │    │ name (text)           │        │
│ name (text)      │  │    │ email (text)          │        │
│ slug (unique)    │  │    │ service (text)        │        │
│ description (txt)│  │    │ message (text)        │        │
│ created_at       │  │    │ read (boolean)        │        │
└──────────────────┘  │    │ created_at            │        │
                      │    └─────────────────────┘        │
                      │                                    │
                      │    ┌─────────────────────┐        │
                      │    │     media            │        │
                      │    ├─────────────────────┤        │
                      │    │ id (UUID) PK         │        │
                      │    │ name (text)           │        │
                      │    │ url (text)            │        │
                      │    │ type (text)           │        │
                      │    │ size (int)            │        │
                      │    │ folder (text)         │        │
                      │    │ created_at            │        │
                      │    └─────────────────────┘        │
                      │                                    │
                      │    ┌─────────────────────┐        │
                      │    │   site_settings      │        │
                      │    ├─────────────────────┤        │
                      │    │ id (UUID) PK         │        │
                      │    │ key (unique text)    │        │
                      │    │ value (jsonb)        │        │
                      │    │ updated_at           │        │
                      │    └─────────────────────┘        │
                      │                                    │
                      │    ┌─────────────────────┐        │
                      │    │  newsletter_subs     │        │
                      │    ├─────────────────────┤        │
                      │    │ id (UUID) PK         │        │
                      │    │ email (unique text)  │        │
                      │    │ subscribed (boolean) │        │
                      │    │ created_at           │        │
                      │    └─────────────────────┘        │
                      │                                    │
                      └────────────────────────────────────┘
```

## 5. ROUTING MAP

```
PUBLIC ROUTES (/(public))
─────────────────────────────────────────────────
/                           → Homepage
/about                      → About page
/services                   → Services overview
/services/[slug]            → Service detail
/portfolio                  → Portfolio grid
/portfolio/[slug]           → Project detail
/blog                       → Blog index
/blog/[slug]                → Blog article
/blog/category/[slug]       → Blog by category
/blog/tag/[slug]            → Blog by tag
/contact                    → Contact page
/search                     → Search results

ADMIN ROUTES (/(admin))
─────────────────────────────────────────────────
/login                      → Admin login
/dashboard                  → Dashboard overview
/dashboard/projects         → Project management
/dashboard/projects/new     → New project
/dashboard/projects/[id]    → Edit project
/dashboard/blog             → Blog management
/dashboard/blog/new         → New post
/dashboard/blog/[id]        → Edit post
/dashboard/services         → Services management
/dashboard/services/[id]    → Edit service
/dashboard/messages         → Messages inbox
/dashboard/media            → Media library
/dashboard/analytics        → Analytics
/dashboard/settings         → Site settings

API ROUTES (/api)
─────────────────────────────────────────────────
GET    /api/projects        → List projects
POST   /api/projects        → Create project (admin)
GET    /api/projects/[id]   → Get project
PUT    /api/projects/[id]   → Update project (admin)
DELETE /api/projects/[id]   → Delete project (admin)
GET    /api/blog            → List posts
POST   /api/blog            → Create post (admin)
GET    /api/blog/[id]       → Get post
PUT    /api/blog/[id]       → Update post (admin)
DELETE /api/blog/[id]       → Delete post (admin)
GET    /api/services        → List services
POST   /api/services        → Create service (admin)
PUT    /api/services/[id]   → Update service (admin)
DELETE /api/services/[id]   → Delete service (admin)
POST   /api/messages        → Send message
GET    /api/messages        → List messages (admin)
POST   /api/media           → Upload media (admin)
DELETE /api/media           → Delete media (admin)
POST   /api/contact         → Contact form
POST   /api/newsletter      → Subscribe
```

## 6. COMPONENT HIERARCHY

```
RootLayout
├── ThemeProvider
├── CommandMenu (Ctrl+K)
├── {children}
│
├── PublicLayout (/ route group)
│   ├── Navbar
│   │   ├── Logo (MY + circuit traces SVG)
│   │   ├── NavLinks (Home, About, Services, Portfolio, Blog, Contact)
│   │   ├── ThemeToggle
│   │   └── MobileDrawer (hamburger menu)
│   ├── ScrollProgress
│   ├── Page Content ({children})
│   │   │
│   │   ├── Homepage
│   │   │   ├── HeroSection
│   │   │   │   ├── EngineeringGrid (background)
│   │   │   │   ├── ParticleBackground (animated particles)
│   │   │   │   ├── FloatingIcons (3D isometric elements)
│   │   │   │   ├── Headline + Subheading
│   │   │   │   └── CTA Buttons (View Portfolio, Read Blog)
│   │   │   │
│   │   │   ├── AboutSection
│   │   │   │   ├── ProfessionalImage
│   │   │   │   └── AnimatedTimeline
│   │   │   │       └── TimelineItem × N
│   │   │   │
│   │   │   ├── ServicesSection
│   │   │   │   └── ServiceGrid
│   │   │   │       └── ServiceCard × N
│   │   │   │
│   │   │   ├── PortfolioSection
│   │   │   │   ├── ProjectFilter (category tabs)
│   │   │   │   └── ProjectGrid (masonry)
│   │   │   │       └── ProjectCard × N
│   │   │   │
│   │   │   ├── BlogSection
│   │   │   │   ├── BlogFeatured (latest featured post)
│   │   │   │   └── BlogGrid
│   │   │   │       └── BlogCard × N
│   │   │   │
│   │   │   └── ContactSection
│   │   │       ├── ContactForm (Name, Email, Service, Message)
│   │   │       └── ContactInfo (social links, map)
│   │   │
│   │   ├── PortfolioPage
│   │   │   ├── ProjectFilter
│   │   │   └── ProjectGrid
│   │   │       └── ProjectCard × N
│   │   │
│   │   ├── ProjectDetailPage
│   │   │   ├── HeroBanner
│   │   │   ├── ProjectGallery
│   │   │   │   └── ImageLightbox
│   │   │   ├── ProjectContent
│   │   │   ├── Technologies Used
│   │   │   ├── Challenges & Results
│   │   │   ├── Video Demo
│   │   │   ├── Downloads
│   │   │   └── RelatedProjects
│   │   │
│   │   ├── BlogIndexPage
│   │   │   ├── BlogFeatured
│   │   │   ├── BlogFilters (category + tag)
│   │   │   ├── BlogGrid
│   │   │   │   └── BlogCard × N
│   │   │   └── NewsletterForm
│   │   │
│   │   ├── BlogArticlePage
│   │   │   ├── ReadingProgress (progress bar)
│   │   │   ├── ArticleHeader (title, meta, featured image)
│   │   │   ├── TableOfContents (sticky sidebar)
│   │   │   ├── ArticleContent (rich text, code highlighting)
│   │   │   ├── ShareButtons
│   │   │   ├── AuthorBio
│   │   │   ├── RelatedArticles
│   │   │   └── NewsletterForm
│   │   │
│   │   ├── ServicesPage
│   │   │   └── ServiceGrid
│   │   │
│   │   ├── ServiceDetailPage
│   │   │   ├── ServiceHero
│   │   │   ├── ServiceContent
│   │   │   ├── Features
│   │   │   └── CTA Section
│   │   │
│   │   └── ContactPage
│   │       ├── ContactForm
│   │       └── ContactInfo (animated world map)
│   │
│   └── Footer
│       ├── Engineering Quote
│       ├── Social Icons
│       ├── Quick Links
│       └── Copyright
│
├── AdminLayout (/admin route group)
│   ├── AdminSidebar
│   │   ├── Logo
│   │   ├── NavItems (Dashboard, Projects, Blog, Services, Messages, Media, Analytics, Settings)
│   │   └── UserInfo + Logout
│   ├── AdminNavbar (top bar, mobile toggle)
│   └── Admin Content ({children})
│       │
│       ├── DashboardPage
│       │   ├── StatCard × 4 (Projects, Posts, Messages, Visitors)
│       │   ├── RecentActivity (timeline)
│       │   ├── RecentMessages (table)
│       │   ├── RecentBlogPosts (mini cards)
│       │   └── QuickActions (buttons)
│       │
│       ├── ProjectsManagement
│       │   ├── DataTable (sort, filter, search, paginate)
│       │   ├── CreateProjectForm
│       │   │   ├── Title, Slug, Description
│       │   │   ├── RichTextEditor (content)
│       │   │   ├── ImageUploader (thumbnail, gallery)
│       │   │   ├── Tags/Categories selector
│       │   │   ├── Technologies input
│       │   │   ├── Links (github, demo, video)
│       │   │   ├── Featured toggle
│       │   │   └── SEOMetadata editor
│       │   └── EditProjectForm (same as create, pre-filled)
│       │
│       ├── BlogManagement
│       │   ├── DataTable (posts list)
│       │   ├── CreatePostForm
│       │   │   ├── Title, Slug, Excerpt
│       │   │   ├── RichTextEditor (content)
│       │   │   ├── FeaturedImage upload
│       │   │   ├── Category select
│       │   │   ├── Tags multi-select
│       │   │   ├── Status (draft/publish/schedule)
│       │   │   ├── Scheduled date picker
│       │   │   └── SEOMetadata editor
│       │   └── EditPostForm
│       │
│       ├── ServicesManagement
│       │   ├── DataTable (services list)
│       │   └── ServiceForm (create/edit)
│       │
│       ├── MessagesInbox
│       │   ├── MessageList (read/unread filter)
│       │   └── MessageDetail (full message view)
│       │
│       ├── MediaLibrary
│       │   ├── Folder navigation
│       │   ├── ImageGrid (thumbnails)
│       │   ├── Upload button (drag & drop)
│       │   └── Image preview modal
│       │
│       ├── AnalyticsPage
│       │   ├── Charts (visitors, page views)
│       │   ├── Top pages
│       │   └── Referrers
│       │
│       └── SettingsPage
│           ├── Site Info (name, description, logo)
│           ├── Social Links
│           ├── Contact Info
│           └── SEO Defaults
```

## 7. API DESIGN

### Authentication
```
POST /api/auth/logout        → Clear session
GET  /api/auth/callback      → Handle OAuth callback
```

### Projects API
```
GET /api/projects
  Query: ?category=&tag=&search=&featured=&page=&limit=&sort=
  Response: { data: Project[], total: number, page: number }

GET /api/projects/[id]
  Response: { data: Project }

POST /api/projects (Admin only)
  Body: { title, slug, description, content, thumbnail, gallery, images,
          video_demo, github_link, external_link, technologies,
          challenges, results, featured, category_id, tags, published }
  Response: { data: Project }

PUT /api/projects/[id] (Admin only)
  Body: (same as POST, partial)
  Response: { data: Project }

DELETE /api/projects/[id] (Admin only)
  Response: { success: true }
```

### Blog API
```
GET /api/blog
  Query: ?category=&tag=&search=&author=&page=&limit=&sort=&status=
  Response: { data: Post[], total: number, page: number }

GET /api/blog/[id]
  Response: { data: Post }

POST /api/blog (Admin only)
  Body: { title, slug, excerpt, content, featured_image, category_id,
          tags, published, draft, scheduled, scheduled_at, seo_title,
          seo_description, canonical_url }
  Response: { data: Post }

PUT /api/blog/[id] (Admin only)
  Body: (same as POST, partial)
  Response: { data: Post }

DELETE /api/blog/[id] (Admin only)
  Response: { success: true }
```

### Services API
```
GET /api/services
  Response: { data: Service[] }

POST /api/services (Admin only)
  Body: { title, slug, description, content, icon_name, image,
          features, order_index, published }
  Response: { data: Service }

PUT /api/services/[id] (Admin only)
  Body: (same as POST, partial)
  Response: { data: Service }

DELETE /api/services/[id] (Admin only)
  Response: { success: true }
```

### Messages API
```
GET /api/messages (Admin only)
  Query: ?read=&page=&limit=
  Response: { data: Message[], total: number }

POST /api/messages
  Body: { name, email, service, message }
  Response: { data: Message }
```

### Media API
```
POST /api/media (Admin only)
  Body: FormData (file)
  Response: { data: { id, url, name, type, size } }

DELETE /api/media (Admin only)
  Body: { id }
  Response: { success: true }
```

### Newsletter API
```
POST /api/newsletter
  Body: { email }
  Response: { success: true }
```

## 8. AUTHENTICATION FLOW

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  User    │     │  Next.js │     │ Supabase │     │ Database │
│          │     │  App     │     │  Auth    │     │          │
└────┬─────┘     └────┬─────┘     └────┬─────┘     └────┬─────┘
     │                 │                 │                 │
     │  Login Request  │                 │                 │
     │────────────────►│                 │                 │
     │                 │  Sign In        │                 │
     │                 │────────────────►│                 │
     │                 │                 │  Verify Creds   │
     │                 │                 │────────────────►│
     │                 │                 │◄────────────────│
     │                 │◄────────────────│                 │
     │                 │  Session Token  │                 │
     │◄────────────────│  (HttpOnly)     │                 │
     │                 │                 │                 │
     │  Access Admin   │                 │                 │
     │────────────────►│                 │                 │
     │                 │  Middleware     │                 │
     │                 │  checks session │                 │
     │                 │  with Supabase  │                 │
     │                 │────────────────►│                 │
     │                 │◄────────────────│                 │
     │                 │                 │                 │
     │  If valid:      │                 │                 │
     │  Show Admin     │                 │                 │
     │◄────────────────│                 │                 │
     │                 │                 │                 │
     │  If invalid:    │                 │                 │
     │  Redirect /login│                 │                 │
     │◄────────────────│                 │                 │
```

### Middleware Protection
```typescript
// src/middleware.ts
// Checks for valid Supabase session on /dashboard/* routes
// Redirects to /login if unauthenticated
// Redirects to /dashboard if already logged in and visiting /login
```

## 9. CMS WORKFLOW

### Blog Post Lifecycle
```
Draft ──► Publish ──► Published
  │                     │
  ▼                     ▼
Edit ◄────────────── Unpublish

Draft ──► Schedule ──► Scheduled ──► (cron) ──► Published
```

### Project Lifecycle
```
Create Draft ──► Save ──► Preview ──► Publish ──► Published
     │                                            │
     └──── Edit ──────────────────────────────────┘
                          │
                          ▼
                       Unpublish (back to draft)
```

### Content Creation Flow (Admin)
```
1. Admin logs in → Dashboard
2. Navigates to "New Blog Post" or "New Project"
3. Fills in form fields
   - Title auto-generates slug
   - Writes content in rich text editor
   - Uploads featured image via media library
   - Selects categories, tags
   - Fills SEO metadata
4. Saves as draft or publishes immediately
5. If scheduled, sets future publication date
6. Content stored in Supabase DB
7. Public site shows published content
```

## 10. USER JOURNEY DIAGRAMS

### Visitor Journey (Public Site)
```
Landing on Homepage
        │
        ▼
┌─────────────────────────────────────┐
│ Hero Section                         │
│ - Sees headline, CTA buttons         │
│ - Views animated 3D illustration     │
│ - Feels engineering/STEM brand       │
└────────┬────────────────────────────┘
         │
         ├──► "View Portfolio" ──► Portfolio Grid
         │         │                   │
         │         ▼                   ▼
         │    Filter by          Click Project
         │    category            Card
         │         │                   │
         │         ▼                   ▼
         │    Browse projects    Project Detail
         │    in masonry grid     Page
         │         │                   │
         │         │              ┌────┴────┐
         │         │              │         │
         │         │         View Gallery  Back to
         │         │         Watch Video   Portfolio
         │         │         View Code
         │         │         Related Proj
         │         │                   │
         ├──► "Read Blog" ──► Blog Index
         │         │              │
         │         │        ┌─────┴──────┐
         │         │        │            │
         │         │    Filter by    Search
         │         │    Category     Posts
         │         ▼        │            │
         │    Click Article │            │
         │         │        ▼            ▼
         │         ▼    Article Page  Results
         │    Read Article         Page
         │    Table of Contents
         │    Share buttons
         │    Subscribe to newsletter
         │         │
         ├──► Services ──► Service Grid
         │         │              │
         │         ▼              ▼
         │    View service   Click "Get
         │    descriptions    Started" CTA
         │         │
         ├──► About ──► Read bio
         │         │    View timeline
         │         │    See skills
         │         │
         └──► Contact ──► Fill contact form
                        Submit message
                        View social links
```

### Admin Journey
```
Login Page (/login)
    │
    ▼
Dashboard Overview
    │
    ├──► Check statistics (projects, posts, messages, visitors)
    │
    ├──► Recent Activity Feed (latest actions)
    │
    ├──► Manage Projects
    │       ├── Create new project (rich text, images, SEO)
    │       ├── Edit existing project
    │       └── Delete project
    │
    ├──► Manage Blog
    │       ├── Create new post (draft/publish/schedule)
    │       ├── Edit post
    │       └── Delete post
    │
    ├──► View Messages
    │       ├── Read messages
    │       └── Mark as read/unread
    │
    ├──► Manage Services
    │       ├── Create/edit service
    │       └── Reorder services
    │
    ├──► Media Library
    │       ├── Upload images
    │       ├── Organize folders
    │       └── Delete media
    │
    ├──► Analytics (page views, visitors, etc.)
    │
    └──► Settings (site info, social links, SEO)
```

## 11. DESIGN SYSTEM TOKENS

```css
/* Colors */
:root {
  --primary: #E0A800;
  --primary-dark: #D89B00;
  --secondary: #0F3D91;
  --accent: #4FC3F7;
  --background: #F8F9FC;
  --surface: #FFFFFF;
  --text-primary: #0D1117;
  --text-secondary: #4A5568;
  --border: #E2E8F0;
}

.dark {
  --background: #0D1117;
  --surface: #161B22;
  --text-primary: #F8F9FC;
  --text-secondary: #8B949E;
  --border: #21262D;
}

/* Typography */
--font-heading: 'Poppins', sans-serif;
--font-body: 'Inter', sans-serif;
--font-code: 'JetBrains Mono', monospace;

/* Spacing */
--section-padding: 6rem 2rem;
--container-max: 1280px;

/* Animation */
--transition-fast: 200ms ease;
--transition-normal: 400ms ease;
--transition-slow: 600ms ease;
```

## 12. PERFORMANCE BUDGET

| Metric | Target |
|--------|--------|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse SEO | 100 |
| First Contentful Paint | < 1.0s |
| Largest Contentful Paint | < 1.5s |
| Time to Interactive | < 2.0s |
| Total Blocking Time | < 100ms |
| Cumulative Layout Shift | < 0.05 |
| Bundle Size (initial) | < 150KB JS |

## 13. SECURITY MEASURES

- Row Level Security (RLS) on all Supabase tables
- Admin role check on protected API routes
- Input validation on all forms (Zod)
- XSS protection via sanitized rich text
- CSRF protection via Supabase auth
- Rate limiting on contact form
- File upload validation (type, size)
- Environment variables for secrets
- HTTP-only cookies for auth tokens
- HTTPS enforced via Vercel

## 14. IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Days 1-2)
- [x] Architecture document
- [ ] Next.js project initialization
- [ ] Tailwind + ShadCN + Theme setup
- [ ] Supabase project + database schema
- [ ] Authentication system

### Phase 2: Core UI (Days 3-5)
- [ ] Design system implementation
- [ ] Navigation + Footer
- [ ] Homepage sections
- [ ] Shared components (animations, particles)
- [ ] Dark mode

### Phase 3: Portfolio & Blog (Days 6-8)
- [ ] Portfolio module (grid, filter, detail)
- [ ] Blog system (index, article, reading)
- [ ] Rich text editor
- [ ] Media library

### Phase 4: Admin Dashboard (Days 9-11)
- [ ] Dashboard overview
- [ ] CRUD for projects, blog, services
- [ ] Messages management
- [ ] Media library
- [ ] Settings

### Phase 5: Polish & Deploy (Days 12-14)
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Vercel deployment
- [ ] Final testing
