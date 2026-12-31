# Qulvaris

Qulvaris Studios oyunlarının vitrini. Kurulum gerektirmeyen düz HTML, CSS ve JavaScript sitesi.

**Adres:** https://zlothex.github.io/Qulvaris/

## Yeni oyun eklemek

`oyunlar.js` dosyasını aç, `OYUNLAR` içindeki bir bloğu kopyala, bilgileri değiştir. Kapak resmi 16:9 olsun ve `img/` klasörüne koy. İlk sıradaki oyun vitrinde büyük görünür. Tür düğmeleri kendiliğinden oluşur.

Çıkacak oyunlar aynı dosyada `YAKINDA` içinde. `tarih: "2027-02-01"` yazılınca geri sayım görünür.

Yapımı süren oyunlarda `erkenErisim: true` satırı durur. Oyun bitince bu satırı sil; not ve filigran kalkar.

## Yorumları açmak

1. Firebase'de bir Realtime Database aç.
2. `yorum-kurallari.json` içeriğini Rules sekmesine yapıştır ve yayınla. Veritabanında başka bir site de varsa kurallarını silme, sadece `yorumlar` bölümünü ekle.
3. Veritabanı adresini `oyunlar.js` içindeki `firebase: ""` satırına yaz.

İstenmeyen bir yorum Firebase konsolunda `yorumlar` altından silinir.

Hata raporları aynı veritabanında `hatalar` altında birikir. Onları sadece sen konsoldan görürsün.

## Yenilik, çeviri ve fragman

`oyunlar.js` içinde `YENILIKLER` güncelleme notlarını, `CEVIRI` İngilizce ve Almanca metinleri tutar. Bir oyunun `fragman` satırına YouTube linki ya da video dosyası yazılabilir.

## Blogger'a bağlamak

Blogger'da Tema bölümünde önce yedek al, sonra **HTML'yi düzenle** ekranına `blogger-tema.xml` içeriğini yapıştır. Tema oyunları bu depodan çeker; `oyunlar.js` değişince Blogger da güncellenir.

## Lisanslar

Yazı tipleri: Orbitron ve Exo 2 (SIL Open Font License, `fonts/`). Oyunlar, görseller ve logo © Qulvaris Studios.
