import Link from 'next/link';
import { Layers, Store, Sparkles, GitBranch, Shield, TrendingUp, ArrowRight, Check } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'Şema Sapma Inbox', desc: 'CRM Tabanı, Envanter Tabanı, Proje Tabanı ve ana-taban arası şema/formül çakışmalarını otomatik kümeleme ile önceliklendirin — Airtable\'da built-in yok.' },
  { icon: TrendingUp, title: 'Formül Bağımlılık Heatmap', desc: 'Funnel aşaması × kategori heatmap, leak severity renkleri ve recovery score tahmini — formül abandonment kaybını anında görün.' },
  { icon: GitBranch, title: 'Formül Blast Radius', desc: 'Formül değişikliğinde görünüm, variant ve abonelik SKU\'larında downstream etki etki önizlemesi.' },
  { icon: Shield, title: 'Etki Simulator', desc: 'Formül değişikliği öncesi/sonrası kar marjı projeksiyonu — hatalı formüllandırmayı önleyin.' },
  { icon: Store, title: 'Multi-Channel Commerce', desc: 'Satış kanalları, kayıt katalogları, otomasyonlar ve alan senkronizasyonu tek workspace\'te.' },
  { icon: Layers, title: 'KVKK Uyumlu Denetim İzi', desc: 'Her formül değişikliği ve kanal senkronizasyon kararı kayıt altında — kurumsal compliance hazır.' },
];

const plans = [
  { name: 'Başlangıç', price: 'Ücretsiz', period: '', highlight: false, items: ['1 taban', '3 kayıt kanalı', 'Temel çakışma inbox', 'Kayıt kataloğu', 'E-posta desteği'] },
  { name: 'Pro', price: '₺649', period: '/ay', highlight: true, items: ['Sınırsız kanal', '25 kullanıcı', 'Leak heatmap + recovery score', 'Auto-resolve kuralları', 'AI çözüm kredileri', 'Öncelikli destek'] },
  { name: 'Kurumsal', price: 'Özel', period: '', highlight: false, items: ['Sınırsız kullanıcı', 'Formül blast radius', 'SSO/SAML', 'Org analytics lisansı', 'API & webhook', 'Özel hesap yöneticisi'] },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal text-primary-foreground">
              <Layers className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-extrabold">GridForge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/pricing" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline">Formüllandırma</Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Giriş</Link>
            <Link href="/register" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-teal-dark">
              Ücretsiz Başla <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="forge-hero">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-medium text-teal-light">
            Airtable kalitesinde, şema sapması intelligence ile
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-surface-foreground sm:text-6xl">
            Multi-channel veri tabanı ekipleri için <span className="text-teal-light">conflict-aware</span> commerce ops
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            GridForge; şema sapma inbox, formül bağımlılık heatmap, formül blast radius ve etki simulator&apos;ü
            tek bir premium platformda birleştirir. Airtable ve Stripe kalibresinde veri yoğunluğu, tam Türkçe arayüz.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-teal-glow hover:bg-teal-dark">
              Ücretsiz Başla <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-base font-semibold text-foreground hover:border-teal/40">
              Formüllandırma
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-basalt/50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold">Airtable&apos;yı aşan üç mutasyon</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Built-in kanal conflict intelligence, conversion leak analysis ve pricing blast radius — app marketplace veya manuel sync gerektirmez.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="surface-card p-6 transition-all hover:border-teal/30 hover:shadow-teal-glow">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-teal/12 text-teal-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold">Basit, şeffaf formüllandırma</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`surface-card p-8 ${p.highlight ? 'border-teal/40 ring-1 ring-teal/20' : ''}`}>
                {p.highlight && <span className="mb-4 inline-block rounded-full bg-teal/12 px-3 py-1 text-xs font-medium text-teal-light">En Popüler</span>}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold">{p.price}</span>
                  <span className="text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-light" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`mt-8 block rounded-lg py-2.5 text-center text-sm font-semibold ${p.highlight ? 'bg-primary text-primary-foreground hover:bg-teal-dark' : 'border border-border hover:border-teal/40'}`}>
                  Başla
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 GridForge — Veri Operasyonları A.Ş. · demo@gridforge.com.tr</p>
      </footer>
    </div>
  );
}
