# Ek bilgi (isteğe bağlı) / Extra knowledge (optional)

CV'de olmayan ama asistanın bilmesini istediğin ayrıntıları buraya ekleyebilirsin
(ör. bir projenin mimarisi, sonuçları, GitHub linki).

- Dosya adı: `<isim>.tr.md` ve/veya `<isim>.en.md` (ör. `stil-danismani.tr.md`)
- İlk satır: `# Başlık` (kaynak olarak bu görünür)
- İsteğe bağlı: `anchor: #proj-stil` (kaynak bağlantısının gideceği bölüm)
- Her `## Alt başlık` ayrı bir parça (chunk) olur.

Ekledikten sonra `npm run build:index` çalıştır. Bu README dizine alınmaz.
Telefon, adres, referans gibi yayımlanmasını istemediğin hiçbir bilgiyi buraya yazma:
buradaki her şey asistan tarafından ziyaretçilere söylenebilir.
