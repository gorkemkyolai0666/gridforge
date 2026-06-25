# GridForge — Mimari

## Genel Bakış

GridForge, Airtable'ın evrimsel varyantı olarak NestJS + Prisma + PostgreSQL backend ve Next.js App Router frontend ile inşa edilmiştir.

```
┌─────────────┐     NEXT_PUBLIC_API_URL     ┌──────────────────┐
│  Next.js    │ ──────────────────────────► │  NestJS API      │
│  Frontend   │         /api prefix          │  (port 5095)     │
│  (4095)     │ ◄────────────────────────── │                  │
└─────────────┘         JWT Bearer           └────────┬─────────┘
                                                      │
                                                      ▼
                                             ┌──────────────────┐
                                             │  PostgreSQL      │
                                             │  (Prisma ORM)    │
                                             └──────────────────┘
```

## Veritabanı İlişkileri

```
Organization (Veri Ops Şirketi) ──┬── Board (Veri Tabanı) ── Column ── Issue (Kayıt) ──┬── Comment
                                  │                                                      ├── IssueLabel ── Label (Alan Kategorisi)
                                  ├── TeamMember                                         ├── Dependency (Tablo/Görünüm link)
                                  ├── Sprint (View Planı) ── SprintIssue                  └── Ceremony (Alan Değişiklik Review)
                                  ├── TriageRule (Şema Auto-Resolve Kuralları)
                                  └── AuditLog
```

## Backend Modülleri

| Modül | Sorumluluk |
|-------|------------|
| `auth` | JWT login/register, @HttpCode(200) login |
| `triage` | **Mutasyon 1:** Şema sapma inbox, tablo kümeleme, auto-resolve kuralları |
| `cycle-analytics` | **Mutasyon 2:** Formül bağımlılık heatmap, recovery score forecast |
| `dependencies` | **Mutasyon 3:** Görünüm etki radar, alan blast-radius |
| `boards` | Veri tabanı yönetimi |
| `issues` | Kayıt kartları |
| `sprints` | View planlama |
| `organizations` | Veri ops şirketi CRUD, plan tier limits |
| `settings` | Org ayarları, AI optimizasyon kredileri |
| `dashboard` | Database ops KPI istatistikleri |

## API Endpoints (Mutasyonlar)

| Endpoint | Açıklama |
|----------|----------|
| `GET /api/triage/inbox` | Şema sapma kuyruğu |
| `GET /api/cycle-analytics/heatmap` | Formül bağımlılık severity heatmap |
| `GET /api/dependencies/radar` | Görünüm etki grafiği |
| `GET /api/dependencies/blast-radius/:id` | Alan değişikliği cascade etkisi |
| `GET /api/health` | Sağlık kontrolü |

## Frontend Layout

| Route | Açıklama |
|-------|----------|
| `/` | Landing page |
| `/login`, `/register` | Kimlik doğrulama |
| `/dashboard` | KPI özeti |
| `/dashboard/triage` | Şema sapma inbox (Mutasyon 1) |
| `/dashboard/cycle-heatmap` | Formül bağımlılık heatmap (Mutasyon 2) |
| `/dashboard/dependencies` | Görünüm blast radius (Mutasyon 3) |
| `/dashboard/boards` | Veri tabanları |
| `/dashboard/issues` | Kayıtlar |
| `/dashboard/settings` | Plan tier, krediler, billing |

## Tasarım Sistemi

Stitch API project `6684652286052432788` — **Pearl & Teal Glassmorphism**:
- Background: `#F8FAFC`
- Surface: `#FFFFFF`
- Primary: `#0D9488`
- Secondary: `#F97316`
- DM Sans + IBM Plex Mono

## Port Yapılandırması

| Servis | Port |
|--------|------|
| Backend | 5095 |
| Frontend | 4095 |

## CORS Yapılandırması

Backend `main.ts` bootstrap fonksiyonunun en üstünde wildcard CORS (`origin: '*'`) aktiftir.

## Deployment Zinciri

1. GitHub Actions CI (backend + frontend build)
2. Provision job: Railway (PostgreSQL + NestJS) + Vercel (Next.js)
3. `NEXT_PUBLIC_API_URL` → `https://gridforge-backend-production.up.railway.app/api`
