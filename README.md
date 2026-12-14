# Elif İlkay Özkan — Portfolyo + RAG Asistanı

Next.js (App Router) ile kişisel portfolyo sitesi: Hakkımda, Deneyim, Projeler, Beceriler,
Eğitim/Sertifikalar, İletişim bölümleri ve CV içeriğinden **yalnızca kaynaklı** yanıt veren bir
yapay zekâ asistanı. Türkçe / İngilizce.

## Çalıştırma

```bash
npm install
npm run build:index   # CV parçalarını embedding'e çevirir → src/data/rag-index.json
ollama serve          # yerel yedek model için (API anahtarı yoksa)
npm run dev           # http://localhost:3000
```

Ücretsiz Gemini ile denemek için aistudio.google.com'dan bir API anahtarı al, `.env.example` dosyasını `.env.local` olarak kopyalayıp `GEMINI_API_KEY` satırına yaz. (Claude ücretli ve isteğe bağlı: `ANTHROPIC_API_KEY`.)

## Mimari (RAG akışı)

```
src/content/profile.ts ──► src/lib/chunks.ts ──► scripts/build-index.ts ──► src/data/rag-index.json
 (CV, TR+EN, tek kaynak)    (bölüm bazlı parçalar,   (multilingual-e5-small,      (parçalar + 384-boyutlu
                             başlık bağlamıyla)        transformers.js / ONNX)      vektörler)

Soru ──► /api/chat ──► retrieve.ts: embedding kosinüs + BM25 (TR→EN terim genişletme)
                       ──► alaka eşiği, en iyi ≤5 kaynak
                       ──► prompt.ts: "yalnızca <sources> ile yanıtla, [n] ile atıf yap"
                       ──► llm.ts: Gemini (GEMINI_API_KEY, ücretsiz) | Claude (isteğe bağlı) | Ollama (yerel)
                       ──► model yoksa / hata verirse: CV'den doğrudan alıntılar
                       ──► NDJSON akışı: kaynaklar + metin → arayüzde [n] → ilgili bölüme bağlantı
```

- **Uydurmama:** model yalnızca getirilen parçaları görür; bilgi yoksa "CV'de yok" der.
- **Gizlilik:** telefon numaraları ve referanslar `profile.ts`'e hiç girilmedi; dolayısıyla ne sitede
  ne de asistanın erişebildiği verilerde yer alıyor.
- **Kötüye kullanım koruması:** 500 karakter soru sınırı, IP başına 10 dakikada 20 soru,
  `max_tokens` sınırı, sistem promptunda prompt-injection kuralları.

## İçerik güncelleme

- CV değişince: `src/content/profile.ts` → `npm run build:index` (`npm run build` bunu otomatik yapar).
- CV'de olmayan proje ayrıntıları: `content/knowledge/` (bkz. oradaki README).

## Yayına alma (Vercel) — henüz yapılmadı

1. Repoyu GitHub'a gönder, Vercel'de "Import Project".
2. Environment Variables: `GEMINI_API_KEY` (ücretsiz kota; isteğe bağlı `GEMINI_MODEL`). Anahtar eklenmezse asistan yalnızca CV alıntılarıyla yanıt verir; ücretsiz kota dolduğunda da aynı moda geçer.
3. Anthropic Console'da aylık harcama limiti koy.

Not: Sorgu embedding'i sunucuda transformers.js ile hesaplanır; ilk istekte model (~120 MB)
`/tmp`'ye indirilir (soğuk başlangıç birkaç saniye). Vercel fonksiyon boyutu sınırı dağıtımda kontrol edilmeli.
