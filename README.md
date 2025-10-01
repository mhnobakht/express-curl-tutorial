# cURL Tutorial Server

یک سرور محلی شبیه httpbin برای تمرین و آموزش cURL

## 📝 درباره پروژه

این پروژه توسط **Majid** و **آکادمی 01** ساخته شده است.

### 🔗 لینک‌های ما
- **اینستاگرام**: [@academy.01](https://instagram.com/academy.01)
- **یوتیوب**: [@academy.01](https://youtube.com/@academy.01)
- **گیتهاب**: [mhnobakht](https://github.com/mhnobakht)

## 🚀 راه‌اندازی

### پیش‌نیازها
- Node.js (نسخه 14 یا بالاتر)
- npm یا yarn

### نصب و اجرا

1. **کلون کردن پروژه**:
```bash
git clone https://github.com/mhnobakht/express-curl-tutorial.git
cd express-curl-tutorial
```

2. **نصب وابستگی‌ها**:
```bash
npm install
```

3. **اجرای سرور**:
```bash
# حالت توسعه (با nodemon)
npm run dev

# یا حالت عادی
npm start
```

سرور روی `http://localhost:3000` اجرا می‌شود.

## 📚 آموزش cURL

### مسیرهای موجود

#### 1. صفحه اصلی
```bash
curl http://localhost:3000/
```

#### 2. درخواست GET
```bash
# درخواست ساده
curl http://localhost:3000/get

# با پارامترهای query
curl "http://localhost:3000/get?name=john&age=25"
```

#### 3. درخواست POST
```bash
# POST با JSON
curl -X POST http://localhost:3000/post \
  -H "Content-Type: application/json" \
  -d '{"name": "john", "city": "tehran"}'

# POST با form data
curl -X POST http://localhost:3000/post \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "name=john&city=tehran"
```

#### 4. آپلود فایل
```bash
# آپلود یک فایل
curl -X POST http://localhost:3000/post \
  -F "file=@/path/to/your/file.jpg"

# آپلود چند فایل
curl -X POST http://localhost:3000/post \
  -F "image1=@/path/to/image1.jpg" \
  -F "image2=@/path/to/image2.png"
```

#### 5. احراز هویت با Bearer Token
```bash
curl http://localhost:3000/bearer \
  -H "Authorization: Bearer your-token-here"
```

#### 6. کوکی‌ها
```bash
# تنظیم کوکی
curl "http://localhost:3000/cookies/set?session=abc123&theme=dark"

# مشاهده کوکی‌ها
curl http://localhost:3000/cookies \
  -H "Cookie: session=abc123; theme=dark"
```

#### 7. ریدایرکت
```bash
# ریدایرکت به URL دیگر
curl -L "http://localhost:3000/redirect-to?url=https://google.com"
```

#### 8. درخواست همه‌جانبه (/anything)
```bash
# GET
curl http://localhost:3000/anything

# POST
curl -X POST http://localhost:3000/anything \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'

# PUT
curl -X PUT http://localhost:3000/anything \
  -H "Content-Type: application/json" \
  -d '{"update": "data"}'

# DELETE
curl -X DELETE http://localhost:3000/anything
```

## 🧪 تست‌های پیشنهادی

### تست‌های پایه
```bash
# 1. تست صفحه اصلی
curl -i http://localhost:3000/

# 2. تست GET با پارامترها
curl "http://localhost:3000/get?test=value&number=123"

# 3. تست POST JSON
curl -X POST http://localhost:3000/post \
  -H "Content-Type: application/json" \
  -d '{"message": "hello world"}'
```

### تست‌های پیشرفته
```bash
# 1. تست با هدرهای سفارشی
curl -X POST http://localhost:3000/anything \
  -H "Content-Type: application/json" \
  -H "X-Custom-Header: test-value" \
  -H "User-Agent: MyApp/1.0" \
  -d '{"data": "test"}'

# 2. تست آپلود فایل
curl -X POST http://localhost:3000/post \
  -F "document=@README.md" \
  -F "description=README file"

# 3. تست Bearer Token
curl http://localhost:3000/bearer \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"

# 4. تست کوکی‌ها
curl -c cookies.txt "http://localhost:3000/cookies/set?user=john&role=admin"
curl -b cookies.txt http://localhost:3000/cookies
```

### تست‌های خطا
```bash
# 1. تست JSON نامعتبر
curl -X POST http://localhost:3000/post \
  -H "Content-Type: application/json" \
  -d '{"invalid": json}'

# 2. تست مسیر ناموجود
curl http://localhost:3000/not-found

# 3. تست ریدایرکت بدون URL
curl http://localhost:3000/redirect-to
```

## 📁 ساختار پروژه

```
express-curl-tutorial/
├── server.js          # فایل اصلی سرور
├── package.json       # تنظیمات npm
├── public/            # فایل‌های استاتیک
│   └── logo.jpg
├── uploads/           # فایل‌های آپلود شده
├── node_modules/      # وابستگی‌ها
└── README.md          # این فایل
```

## 🔧 تنظیمات

### متغیرهای محیطی
```bash
# تغییر پورت (پیش‌فرض: 3000)
PORT=8080 npm start
```

### وابستگی‌ها
- **express**: فریمورک وب
- **multer**: مدیریت آپلود فایل
- **cookie-parser**: مدیریت کوکی‌ها
- **morgan**: لاگ درخواست‌ها

## 🎯 کاربردها

این سرور برای موارد زیر مفید است:
- آموزش cURL و HTTP
- تست API ها
- توسعه و دیباگ
- تمرین با درخواست‌های HTTP
- شبیه‌سازی سرویس‌های خارجی

## 🤝 مشارکت

برای مشارکت در این پروژه:
1. پروژه را fork کنید
2. شاخه جدید بسازید (`git checkout -b feature/amazing-feature`)
3. تغییرات را commit کنید (`git commit -m 'Add amazing feature'`)
4. به شاخه push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## 📄 مجوز

این پروژه تحت مجوز MIT منتشر شده است. برای جزئیات بیشتر فایل [LICENSE](LICENSE) را مطالعه کنید.

## 📞 تماس

- **ایمیل**: [ایمیل شما]
- **اینستاگرام**: [@academy.01](https://instagram.com/academy.01)
- **یوتیوب**: [@academy.01](https://youtube.com/@academy.01)

---

**ساخته شده با ❤️ توسط Majid و آکادمی 01**
