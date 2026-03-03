# Mahmut Paşa - Siyah Beyaz Biyografi Sitesi
## Bootstrap 5 Ders Notları

Bu belgede, projemizde (Ana sayfa, Biyografi ve Galeri sayfaları) kullandığımız **Bootstrap 5** kodlarının (sınıflarının) ne anlama geldiğini ve nasıl çalıştığını, ders işler gibi adım adım inceleyeceğiz.

Bootstrap, web sayfalarını hızlıca ve mobil uyumlu (responsive) bir şekilde tasarlamamızı sağlayan dünyanın en popüler CSS kütüphanesidir. Kodlarımızda bir Bootstrap sınıfı çağırdığımızda, aslında arka planda yazılmış uzun CSS kodlarını tek kelimeyle sitemize entegre etmiş oluruz.

---

### 1. Izgara ve Düzen (Grid & Layout) Sistemi
Bootstrap'in kalbi Izgara (Grid) sistemidir. Sayfayı görünmez 12 sütuna böler ve içerikleri bu sütunlara göre yerleştiririz.

* **`container`**: İçeriklerin ortalanmasını ve kenarlardan estetik bir boşluk (margin) bırakılmasını sağlar. Sayfanın en temel taşıyıcısıdır.
* **`row`**: Izgara sisteminde bir "satır" oluşturur. İçine eklenecek sütunların (column) düzgün durmasını sağlar.
* **`col-md-6`, `col-md-4`, `col-md-8`**: "Col" sütun (column) demektir. `md` (Medium) ise ekran boyutunu belirtir (tabletler ve daha büyük ekranlar). Sonundaki sayı ise 12 sütunluk genişliğin ne kadarını kaplayacağını belirtir.
  * *Örnek:* `col-md-6`, orta ve büyük ekranlarda yan yana 2 parça (6+6=12) oluştururken, mobilde alt alta geçer. Biyografi sayfasındaki resim ve yazı yan yana bu şekilde durur.
* **`g-4`**: (Gap) Satır veya sütunlar arasındaki boşluğu (aralığı) belirler. Galeri sayfasındaki fotoğrafların arasında boşluk bırakmak için kullandık.
* **`align-items-center`**: Bir satırın (row) içindeki ögeleri **dikey** olarak ortalar.
* **`justify-content-center`**: Bir satırın (row) içindeki ögeleri **yatay** olarak ortalar. (İletişim formunu ortalamak için kullandık).

---

### 2. Navigasyon Çubuğu (Navbar - Üst Menü)
Web sitemizin en üstündeki menü alanı için kullanılan sınıflardır.

* **`navbar`**: Menümüzün ana taşıyıcı sınıfıdır.
* **`navbar-expand-lg`**: Menünün mobilde (hamburger ikonuna) dönüşüp, büyük ekranlarda (Large - lg) yan yana açılmasını (expand) sağlar.
* **`navbar-dark`**: Menünün arka planının koyu (dark), üzerindeki yazıların ise beyaz olacağını Bootstrap'e bildirir.
* **`navbar-brand`**: Menünün sol üstünde yer alan logo veya marka ismi (Bizim sitemizde "MAHMUT PAŞA") için kullanılır.
* **`navbar-toggler`** & **`navbar-toggler-icon`**: Mobildeyken menüyü açıp kapatmaya yarayan üç çizgili açılır kapanır hamburger butonu ikonudur.
* **`navbar-nav`**, **`nav-item`**, **`nav-link`**: Sırasıyla menü listesinin kendisi, menü elemanları ve tıklanabilir bağlantılarını belirtir.
* **`ms-auto`**: (Margin Start Auto) Bootstrap 5'te menü elemanlarını **sağa yaslamak** için kullanılır. Sol taraftaki boşluğu otomatik (auto) doldurarak ögeleri sağa iter.
* **`active`**: Hangi sayfadaysak o menü elemanının parlak ve belirgin (aktif sayfa) görünmesini sağlar.

---

### 3. Hizalama, Boşluklar ve Tipografi (Yazı Tipleri)
Yazıların boyutları ve aralarındaki mesafeleri ayarlamak için kullandığımız sihirli kelimeler.

**Boşluklar (Spacing):**
Bootstrap boşlukları `m` (margin - dış boşluk) ve `p` (padding - iç boşluk) harfleriyle belirtir. Yönler: `t` (top), `b` (bottom), `y` (y-axis: alt-üst), `x` (x-axis: sağ-sol). Sonundaki rakamlar 0'dan 5'e kadardır.
* **`py-5`**: Hem üstten hem alttan (y ekseni) maksimuma yakın (5) iç boşluk (padding) bırak.
* **`mt-3`, `mt-4`**: Üstten (Margin Top) 3 veya 4 birim dış boşluk bırak.
* **`mb-3`, `mb-4`, `mb-5`**: Alttan (Margin Bottom) boşluk bırak. `mb-md-0` diyerek "sadece mobilde alttan boşluk bırak, tablet/PC ekranlarında (md) sıfırla" gibi şartlı komutlar verebiliriz.

**Tipografi (Metinler):**
* **`text-center`**: Yazıları ve içindeki görselleri ortalar.
* **`text-white`**: Metin rengini tamamen beyaz yapar.
* **`display-1`**: Sitedeki en büyük ve en belirgin başlık türüdür (Ana sayfadaki "HOŞGELDİNİZ" yazısı).
* **`fw-bold`**: (Font Weight Bold) Yazının kalın (bold) olmasını sağlar.
* **`lead`**: Standart paragrafların daha okunabilir, hafif büyük ve zarif olmasını sağlar.
* **`list-unstyled`**: Biyografi sayfasındaki "Yetenekler" listesinin başındaki sıkıcı madde imlerini (yuvarlak noktaları) kaldırır.

---

### 4. Görseller ve Kartlar (Cards)
Görsellerin ve bilgilerin düzenli gösterimi için.

* **`img-fluid`**: Bir fotoğrafın eklendiği alanın dışına taşmasını engeller. Ekran küçüldükçe fotoğraf da aynı oranda küçülür (Responsive resim).
* **`rounded`**: Fotoğrafların veya kutuların kenarlarına hafif estetik bir kavis (yuvarlaklık) verir.
* **`shadow-lg`**: Profil fotoğrafının arkasına büyük bir gölge efekti (shadow) atarak resmin derinlik kazanmasını sağlar.
* **`card`**: Galeri sayfasındaki çerçeveli kutucukları oluşturur.
* **`card-img-top`**: Fotoğrafın, kart kutusunun üst kısmına tam oturmasını sağlar.
* **`card-body`** & **`card-text`**: Kartın altındaki yazı kısmına gerekli boşlukları vererek okunabilir bir metin gövdesi oluşturur.

---

### 5. Formlar ve Butonlar

* **`form-label`**: Form alanındaki başlıklar (Adınız, E-postanız vb.) için kullanılır.
* **`form-control`**: Girdi alanlarını (input ve textarea) otomatik olarak şekillendirir, %100 genişliğe yayar ve güzel bir odaklanma (focus) efekti ekler.
* **`btn`**: Herhangi bir link veya butonu Bootstrap butonuna çevirir.
* **`btn-lg`**: Butonun büyük (Large) boyutta olmasını sağlar.
* **`w-100`**: (Width 100%) Form gönder butonunun ekranın / bulunduğu kutunun %100'ünü kaplamasını sağlar.

---

### 6. Arka Planlar ve Çizgiler (Colors & Borders)

* **`bg-dark`**, **`bg-black`**: Form elemanlarının veya kartların arka planlarını koyu (dark) veya tam siyah (black) yapar. Sitemizin "Siyah-Beyaz" konsepti buradan beslenir.
* **`border-light`**, **`border-secondary`**: Çizgi rengini sırasıyla açık renk veya soluk bir gri (secondary) yapar.
* **`border-top`**: Footer/İletişim bölümünün en üstüne yatay bir ayıraç çizgisi çeker.

*(Not: Kodlar arasında gördüğünüz `navbar-custom`, `btn-bw`, `grayscale`, `fade-in` gibi sınıflar doğrudan Bootstrap'e ait değildir; tarafımızca `style.css` dosyası içine özel olarak yazılmış olan Özel (Custom) sınıflardır.)*
