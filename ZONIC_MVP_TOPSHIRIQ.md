# ZONIC - MVP (Minimal Yashashovchi Mahsulot) Texnik Topshirig'i

Ushbu hujjat loyihaning MVP bosqichini ishlab chiqish uchun dasturchilarga mo'ljallangan aniq texnik topshiriq (TT) hisoblanadi. Asosiy maqsad - mavjud UI/UX dizaynni saqlab qolgan holda, faqatgina quyida keltirilgan funksiyalarni to'liq, xatosiz va ishonchli ishlashini ta'minlash. Qo'shimcha (bu ro'yxatda bo'lmagan) funksiyalarni qo'shish qat'iyan man etiladi.

## 1-MODUL: Foydalanuvchi Tizimi va Sozlamalar
*Asosiy maqsad: Foydalanuvchi ilovaga kirishi, ma'lumotlarini sozlashi va tizimda o'z shaxsiga ega bo'lishini ta'minlash.*

1. **Ro'yxatdan o'tishni soddalashtirish (#5):** Mavjud ro'yxatdan o'tish va avtorizatsiya sahifalaridagi ortiqcha qadamlarni olib tashlash, ma'lumotlarni kiritishni tez va qulay qilish.
2. **Parametrlar va Profil integratsiyasi (#6):** "Parametrlar" (Settings) qismini to'liq ishga tushirish (til o'zgartirish, o'lchov birliklari, maxfiylik) va bu ma'lumotlarni ro'yxatdan o'tishdagi ma'lumotlar bilan to'liq sinxronlash (Backend bilan).
3. **Avatar muammosi (#7):** Foydalanuvchi avatarlari (rasmlari) va ramkalarining tizim bo'ylab to'g'ri ko'rinmasligi yoki yuklanmasligi bilan bog'liq muammolarni to'liq hal qilish.

## 2-MODUL: Asosiy Mexanika (Yugurish va Hududlar)
*Asosiy maqsad: ZONIC'ning yuragi bo'lgan yugurish va hudud egallash mantig'ini adolatli, tushunarli va xatosiz qilish.*

4. **Hudud egallashdagi mantiqni to'g'rilash (#1):** Xaritada hududlarni egallash, bosib olish, qo'shib olish, kesib olish qoidalarini aniqlashtirish va tizimli xatoliklarni bartaraf etish. Boshqa foydalanuvchi hududiga kirganda yoki chegaralar kesishganda ogohlantirish tizimini kiritish.
5. **Erkin yugurish (KM) vs Hudud egallash (KM²) (#2):** Ikki xil rejimni bir-biridan qat'iy ajratish. Foydalanuvchi faqat masofa bosib o'tsa (KM), bu uning hududiga qoshilmaydi. Hudud egallash qoidalari bo'yicha yugursagina maydon (KM²) hisoblanishi kerak. Antichit (halol raqobat - tezlikni nazorat qilish) ni ishga tushirish.
6. **Umumiy Statistika va Diagrammalar (#4):** Ilova bo'ylab (Profil, Asosiy sahifa) foydalanuvchi natijalari diagrammalarida KM va KM² ko'rsatkichlarining aniq, hisob-kitoblarga asoslangan holda to'g'ri chiqishini ta'minlash.

## 3-MODUL: Ijtimoiy Interaksiya va Reyting
*Asosiy maqsad: Foydalanuvchilarni raqobatlashishga, muloqot qilishga va ilovaga tez-tez kirishga undash.*

7. **Faoliyat Tarixi (Feed) yangilanishi (#3):** Yugurish (KM) va Hudud egallash (KM²) natijalarini "Faoliyat Tarixi" (Feed) sahifasida bir-biridan farq qiluvchi, innovatsion va qulay postlar shaklida chiqarish.
8. **Reyting tizimi (#8):** "Leaderboard" (Reyting) sahifasini 100% ishchi holatga keltirish va foydalanuvchilarning real ro'yxatdan o'tgan ma'lumotlari, ochkolari asosida dinamik shakllanishini ta'minlash.
9. **24-soatlik faollik ballari (#15):** Foydalanuvchini har kuni kirishiga undash uchun faollikka qarab 24 soat ichida beriladigan (yoki yonib ketadigan) dinamik ball tizimini joriy qilish.
10. **Do'stlar sahifasi (#9 & #10):** "Do'stlar" bo'limini to'liq ishga tushirish (do'st qo'shish, qabul qilish/rad etish). Bosh sahifadagi yon panelda (yoki xaritada) do'stlarning hududlari bilan tanishish funksiyasidagi xatoliklarni butunlay yo'qotish.
11. **Push-bildirishnomalar (#11):** Do'stlik so'rovlari, hududga qilingan hujumlar, rating o'zgarishlari va ilova ichki yangiliklari uchun Push va ilova ichki bildirishnomalar tizimini ulash.

## 4-MODUL: Tijoratlashtirish va Sun'iy Intellekt
*Asosiy maqsad: Loyihadan daromad ko'rishni boshlash va foydalanuvchi tajribasini boyitish.*

12. **Market va Do'kon (#16):** "Market" sahifasini to'liq yurgizish. U yerdan raqamli mahsulotlar (yangi avatar ramkalari, chorlovlar) sotib olish mexanikasini yaratish.
13. **Premium Versiya va To'lov Tizimi (#14):** Barcha obunalar va Premium funksiyalar (masalan, kengaytirilgan statistika yoki bonuslar) uchun to'lov shlyuzlari (Payme/Click yoki Stripe/Apple Pay) integratsiyasini yakunlash.
14. **AI Integratsiyasi (#13):** Ilovadagi Sun'iy Intellekt (AI murabbiy yoki tahlilchi) qismini arxitekturaga mos ravishda ulash, to'g'ri promptlarni sozlash va to'liq ishlashini ta'minlash.

## 5-MODUL: Boshqaruv (Control Panel)
15. **Admin Panel (#12):** Ma'muriyat uchun ilovani kuzatish paneli. Foydalanuvchilarni bloklash, tizimdagi umumiy statistika (hududlar, tranzaksiyalar, ro'yxatdan o'tganlar qamrovi) kabi mavjud ehtiyojlarga mos holatda sodda, ammo xavfsiz Admin Panel ishlab chiqish.

---

### Dasturchilar uchun Muhim Eslatma (Qoidalar):
* **Dizayn o'zgarmaydi:** Mavjud ZONIC UI/UX dizayni va animatsiyalari qat'iy saqlab qolinadi.
* **Chegaralangan ko'lam (Scope Constraint):** Faqatgina yuqoridagi 15 band bajariladi. O'zboshimchalik bilan keraksiz qo'shimcha menyular, chatlar yozish kabi ishlarga vaqt sarflanmasin.
* **Maqsad:** Ishlaydigan, real ma'lumotlarga asoslangan va taqdimotga (investorlar/auditoriya) tayyor MVP yaratish.
