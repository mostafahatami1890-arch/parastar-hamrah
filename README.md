# پرستار همراه

نسخه نمایشی اولیه و راست‌چین برنامه «پرستار همراه».

## امکانات فعلی
- صفحه معرفی خدمات مراقبتی
- نمایش دسته‌بندی خدمات
- فرم آزمایشی درخواست با نمایش نتیجه در همان دستگاه
- قابلیت نصب به‌صورت وب‌اپ (PWA) پس از میزبانی روی HTTPS

## محدودیت‌های مهم
این پروژه هنوز سامانه عملیاتی نیست: درخواست‌ها به سرور ارسال نمی‌شوند، حساب کاربری و احراز هویت وجود ندارد، اعزام نیرو و پرداخت فعال نیستند. از وارد کردن اطلاعات واقعی بیمار یا اطلاعات حساس خودداری کنید. پیش از استفاده عمومی باید امنیت، حریم خصوصی، مجوزهای حرفه‌ای، مدیریت درخواست‌ها و backend پیاده‌سازی و بررسی شوند.

## اجرا
فایل‌ها را روی یک میزبان HTTPS قرار دهید و `index.html` را باز کنید. برای توسعه محلی، یک وب‌سرور محلی لازم است.

<!DOCTYPE html><html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>پرستار همراه</title>
<style>
body {
  font-family: Tahoma, sans-serif;
  background: #eaf5f5;
  margin: 0;
  padding: 20px;
  text-align: center;
}
.container {
  max-width: 450px;
  margin: 30px auto;
  background: white;
  padding: 25px;
  border-radius: 18px;
  box-shadow: 0 4px 15px #bbb;
}
h1 { color: #087e83; }
p { color: #555; }
input, select, button {
  width: 100%;
  box-sizing: border-box;
  padding: 13px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
}
button {
  background: #087e83;
  color: white;
  border: none;
  cursor: pointer;
}
.services {
  text-align: right;
  line-height: 2.2;
}
</style>
</head>
<body>
<div class="container">
<h1>پرستار همراه</h1>
<p>خدمات پرستاری و مراقبت در منزل</p>
<h3>خدمات ما</h3>
<div class="services">
✓ تزریقات و پانسمان<br>
✓ مراقبت از سالمندان<br>
✓ مراقبت از بیماران<br>
✓ خدمات پرستاری در منزل<br>
✓ مراقبت پس از ترخیص
</div>
<hr>
<h3>ثبت درخواست خدمات</h3>
<form id="requestForm">
<input type="text" name="name" placeholder="نام و نام خانوادگی" required>
<input type="tel" name="phone" placeholder="شماره تماس" required>
<select name="service" required>
<option value="">انتخاب خدمت</option>
<option>تزریقات</option>
<option>پانسمان</option>
<option>مراقبت از سالمند</option>
<option>مراقبت از بیمار</option>
<option>پرستاری در منزل</option>
</select>
<button type="submit">ثبت درخواست</button>
</form>
<p id="result"></p>
</div>
<script src="App.js"></script>
</body>
</html>
