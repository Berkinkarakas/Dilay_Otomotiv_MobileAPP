# Dilay Otomotiv Mobil Uygulaması

Expo Router tabanlı bu React Native uygulaması, Dilay Otomotiv müşterilerinin ürünleri inceleyebilmesini, favorilerine ekleyebilmesini ve sipariş ile çekici hizmetleri için şirketle iletişime geçebilmesini sağlar. Proje Expo Go ile iOS cihazlarda kolayca test edilebilmesi için yapılandırılmıştır.

## Özellikler
- ✅ Expo Router ile sekmeli navigasyon (Ana Sayfa, Kategoriler, Sepet, Profil)
- ✅ JWT tabanlı kimlik doğrulama entegrasyonu (giriş, kayıt, profil güncelleme)
- ✅ REST API üzerinden ürün, kategori, sepet, sipariş ve favori yönetimi
- ✅ 7/24 çekici ve iletişim sayfaları
- ✅ iOS ve Android uyumlu modern tasarım bileşenleri

## Gereksinimler
- Node.js 18+
- npm veya yarn
- Expo CLI (global kurulum isteğe bağlıdır, `npx` komutları kullanılabilir)

## Kurulum
1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. API adresinizi tanımlayın. Varsayılan adres `https://api.dilayotomotiv.com` olarak ayarlanmıştır. Geliştirme ortamında farklı bir URL kullanmak için aşağıdaki seçeneklerden birini uygulayın:
   - `app.json` dosyasındaki `extra.apiUrl` alanını güncelleyin veya
   - Çalıştırma sırasında ortam değişkeni tanımlayın:
     ```bash
     EXPO_PUBLIC_API_URL="http://localhost:8001" npx expo start
     ```

3. Expo geliştirme sunucusunu başlatın:
   ```bash
   npm run start
   ```

4. iOS cihazınızda Expo Go uygulamasını açın ve terminalde gösterilen QR kodunu okutun.

## Dizim Yapısı
```
app/                # Expo Router rotaları
  (tabs)/           # Alt sekme ekranları
  auth/             # Giriş ve kayıt ekranları
  product/[id].tsx  # Ürün detay ekranı
  ...
assets/             # Uygulama ikonları ve splash görseli
src/components/     # Yeniden kullanılabilir bileşenler
src/contexts/       # Auth ve sepet context'leri
src/hooks/          # Özel hook'lar (ör. favoriler)
src/services/       # Axios tabanlı API istemcisi
src/styles/         # Tema dosyası
```

## Test Kullanıcı Akışı
1. Uygulamayı açtığınızda splash ekranı sonrası ana sekmeler yüklenir.
2. `Profil` sekmesinden hesabınıza giriş yapabilir veya kayıt olabilirsiniz.
3. Ana sayfadaki ürün kartlarından detaylara gidebilir, sepete ekleme ve favorilere alma işlemleri yapabilirsiniz.
4. Sepet sekmesinde ürün miktarlarını güncelleyebilir veya ödeme adımı için yönlendirme alabilirsiniz.

## Derleme Notları
- Expo Router 4 ve Expo SDK 52 ile uyumlu olacak şekilde `babel.config.js` içerisine `expo-router/babel` eklendi.
- `app.json` içinde iOS ve Android paket tanımları bulunur; dağıtım için gerektiğinde güncelleyebilirsiniz.

## Lisans
Bu proje Dilay Otomotiv için hazırlanmıştır. Tüm hakları saklıdır.
