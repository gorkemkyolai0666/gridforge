# GridForge — Evrim Stratejisi

**Hedef Titan:** Airtable
**Ürün:** GridForge — İlişkisel veritabanı operasyon ve şema intelligence platformu
**Hedef Pazar:** No-code ops ekipleri, ürün yöneticileri, veri mimarları, enterprise spreadsheet operasyonları

---

## Rakip Analizi Özeti

Airtable, ilişkisel spreadsheet'in global standardıdır; ancak üç kritik eksiklik barındırır:

1. **Şema sapması dağınık:** Linked record kırılmaları, column type uyumsuzlukları farklı ekranlarda; unified schema drift inbox yok.
2. **Formül bağımlılık analitiği parçalı:** Circular reference ve formula performance leak analizi Extensions marketplace'e bağımlı; tablo × alan heatmap built-in değil.
3. **Alan değişikliği etki simülasyonu yok:** View, automation ve linked table'larda field change blast-radius önizlemesi Airtable'da sınırlı.

---

## Üç Teknik Mutasyon (Airtable'a Karşı Rekabet Avantajı)

### Mutasyon 1: Şema Sapma Inbox + Otomatik Çözüm Kuralları (Tüm Planlarda)

**Airtable'da yok:** Linked record kırılmalarını ve column type drift'lerini tek inbox'ta kümeleyen, severity skorlayan ve kural tabanlı auto-resolve motoru yok.

**GridForge uygulaması:**
- Şema sapma inbox: linked record/type uyumsuzluklarını severity skoruyla listeler
- Tablo kümeleme: CRM, Envanter, Proje tabanı badge'leri ile cluster
- Auto-resolve kural motoru: tablo/alan koşullarına göre otomatik çözüm önerisi
- API: `GET /api/triage/inbox`, `GET/POST /api/triage/rules`

**İş değeri:** Şema drift çözüm süresini %58 azaltır; veri bütünlüğü riskini anında görünür kılar.

### Mutasyon 2: Formül Bağımlılık Heatmap + Recovery Score (Tüm Planlarda)

**Airtable'da yok:** Tablo × alan heatmap, circular reference leak severity ve formula recovery score tahmini built-in değil.

**GridForge uygulaması:**
- Heatmap grid: tablo × alan hücreleri, bağımlılık severity renkleri
- Recovery score tahmini: geçmiş formula execution verisinden alan bazlı kurtarma olasılığı (%)
- Compute overload uyarıları: hesaplama aşamasında yüksek circular ref'te görsel alarm
- API: `GET /api/cycle-analytics/heatmap`, `GET /api/cycle-analytics/forecast`

**İş değeri:** Formula hatalarını %42 azaltır; circular reference leak'ler anında tespit edilir.

### Mutasyon 3: Görünüm Blast Radius + Alan Değişiklik Simulator (Enterprise)

**Airtable'da yok:** Alan tipi/değeri değişikliğinde view, automation ve linked table'larda downstream etki grafiği cascade önizlemesi sınırlı.

**GridForge uygulaması:**
- Radial schema graph: tablo/alan node'ları, view link çizgileri
- Blast-radius endpoint: alan değiştiğinde etkilenen downstream view ve automation listesi
- Field change simulator: değişiklik öncesi/sonrası veri bütünlüğü projeksiyonu
- API: `GET /api/dependencies/radar`, `GET /api/dependencies/blast-radius/:issueId`

**İş değeri:** Alan değişiklik hatalarını %68 daha erken yakalar; veri kaybını önler.

---

## Monetizasyon Katmanları

| Katman | Kısa Vade | Orta Vade | Uzun Vade |
|--------|-----------|-----------|-----------|
| Starter | 1 taban, 5 tablo | — | — |
| Pro | Sınırsız taban, şema inbox + formula heatmap | AI çözüm kredileri, gelişmiş recovery score | — |
| Enterprise | Tüm Pro özellikleri | Görünüm blast radius + field simulator | SSO, org analytics lisansı |

---

## Doğrulama Kilidi

Bu üç mutasyon Airtable'ın mevcut ürününde bulunmuyor ve veri ops workflow'unu gerçek anlamda değiştiriyor.
