# 🚗 Parkly DZ - Smart Parking Platform

منصة ذكية لمواقف السيارات في الجزائر 🇩🇿

![Parkly DZ](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ مميزات التطبيق

### 🗺️ الخريطة التفاعلية
- خريطة كاملة الشاشة مع دعم Google Maps
- 5 مواقف ذكية في وهران
- markers تفاعلية مع حالة التوفر

### 🤖 نظام الذكاء الاصطناعي
- تنبؤات ذكية لتوفر الأماكن
- تحديث كل 5 ثواني
- مؤشرات مرئية (🟢 🟡 🔴)

### 📱 تجربة مستخدم متميزة
- Bottom Sheet مثل Uber
- Toast Notifications
- Loading Animations
- تصميم Dark Mode

### 📊 لوحة الإدارة
- إحصائيات الحجوزات
- رسوم بيانية
- جدول الحجوزات

---

## 📁 هيكل المشروع

```
parkly-dz/
├── index.html          # الصفحة الرئيسية
├── dashboard.html      # لوحة الإدارة
├── SPEC.md            # مواصفات المشروع
├── css/
│   ├── styles.css     # أنماط التطبيق الرئيسي
│   └── dashboard.css  # أنماط لوحة الإدارة
└── js/
    ├── app.js         # التطبيق الرئيسي
    ├── map.js         # تكامل الخريطة
    ├── ai.js          # نظام الذكاء الاصطناعي
    ├── booking.js     # نظام الحجز
    ├── ui.js          # مكونات UI
    └── dashboard.js   # منطق لوحة الإدارة
```

---

## 🚀 كيفية التشغيل

### الطريقة الأولى: VS Code Live Server

1. **افتح المشروع في VS Code**
   ```
   File → Open Folder → parkly-dz
   ```

2. **شغّل Live Server**
   - اضغط `F1` واكتب `Live Server: Open with Live Server`
   - أو اضغط بزر الماوس الأيمن على `index.html` واختر `Open with Live Server`

3. **افتح في المتصفح**
   - `http://localhost:5500` للتطبيق الرئيسي
   - `http://localhost:5500/dashboard.html` للوحة الإدارة

### الطريقة الثانية: Python HTTP Server

```bash
# افتح Terminal في مجلد المشروع
cd parkly-dz

# شغّل السيرفر
python -m http.server 8000

# افتح في المتصفح
http://localhost:8000
```

### الطريقة الثالثة: Node.js

```bash
# ثبت http-server
npm install -g http-server

# شغّل السيرفر
http-server -p 8080
```

---

## 🔑 مفتاح Google Maps API

### لإضافة مفتاح API الخاص بك:

1. **افتح ملف** `js/map.js`
2. **ابحث عن السطر:**
   ```javascript
   const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';
   ```
3. **استبدل `YOUR_GOOGLE_MAPS_API_KEY` بمفتاحك**

### الحصول على مفتاح مجاني:
1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. أنشئ مشروع جديد
3. فعّل Maps JavaScript API
4. أنشئ بيانات اعتماد (API Key)

> ⚠️ **ملاحظة**: التطبيق يعمل بدون مفتاح API باستخدام خريطة بديلة (Fallback)

---

## 🎨 نظام الألوان

| اللون | الكود | الاستخدام |
|-------|-------|----------|
| Primary | `#3B82F6` | الأزرق الرئيسي |
| Dark BG | `#0F172A` | الخلفية الداكنة |
| Surface | `#1E293B` | البطاقات |
| Success | `#22C55E` | متاح |
| Warning | `#F59E0B` | محدود |
| Danger | `#EF4444` | ممتلئ |

---

## 🛠️ التقنيات المستخدمة

- **HTML5** - بنية الصفحة
- **CSS3** - التصميم والأنيميشن
- **Vanilla JavaScript** - المنطق
- **LocalStorage** - تخزين البيانات
- **OpenStreetMap** - خريطة بديلة

---

## 📱 التوافق

- ✅ Chrome (الإصدار الأحدث)
- ✅ Firefox (الإصدار الأحدث)
- ✅ Safari (الإصدار الأحدث)
- ✅ Edge (الإصدار الأحدث)
- ✅ متصفحات الجوال

---

## 📝 الملاحظات

- التطبيق يستخدم `localStorage` لتخزين بيانات الحجز
- يتم تحديث تنبؤات AI كل 5 ثواني
- يمكن مسح البيانات عبر `localStorage.clear()`

---

## 👨‍💻 المطور

**Parkly DZ Team**
- البريد: info@parkly.dz
- الموقع: parkly.dz

---

## 📄 الترخيص

MIT License - свободное использование

---

<div align="center">
  <p>صنع بـ ❤️ في الجزائر</p>
  <p>Made with ❤️ in Algeria</p>
</div>