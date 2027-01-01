const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB1QOYrQL61dp_v24gSEc0tOFa1lwDDpLc",
  authDomain: "toan-hoc-lop-3.firebaseapp.com",
  projectId: "toan-hoc-lop-3",
  storageBucket: "toan-hoc-lop-3.firebasestorage.app",
  messagingSenderId: "695412336817",
  appId: "1:695412336817:web:0f10067461ecef04091a90"
};
// Trên Netlify: đăng nhập ngay tại tên miền của trang (cần file _redirects)
if (location.hostname.endsWith('.netlify.app')) FIREBASE_CONFIG.authDomain = location.host;
