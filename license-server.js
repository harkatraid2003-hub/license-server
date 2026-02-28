// license-server.js - نسخة بسيطة بدون قاعدة بيانات
const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

// قاعدة بيانات في الذاكرة (Map)
const licenses = new Map();

// المفاتيح الجديدة (100 مفتاح)
const testKeys = [
  'RZ25-DW7K-M3P9-XH4F', 'RZ25-QN8V-L2T6-WJ9R', 'RZ25-BG4Y-S7K1-FP3M',
  'RZ25-HX9D-N5V2-QT8L', 'RZ25-KM3W-P8R4-YB6N', 'RZ25-FJ7Q-T2L9-VH5X',
  'RZ25-WP4N-K6M8-RD1Y', 'RZ25-LT9B-V3Q7-NH2F', 'RZ25-YH6R-M1P4-XK8W',
  'RZ25-QD2V-L7T9-BN3J', 'RZ25-NX5K-W8M2-FP6R', 'RZ25-BT1Q-Y4V7-LH9D',
  'RZ25-MJ8W-P3N6-RX2K', 'RZ25-VH4L-T9Q1-YB7F', 'RZ25-KP6D-M2R8-NW5X',
  'RZ25-RL9T-V5K3-QH1Y', 'RZ25-XN2B-L8P6-WM4J', 'RZ25-FW7Q-T1V9-KH3R',
  'RZ25-YB5M-P4L2-NX8D', 'RZ25-QT8K-W6R1-VJ9H', 'RZ25-HM3V-L9P7-BN2X',
  'RZ25-KJ6W-T2Q4-RY8F', 'RZ25-NP1L-V8M5-XH9D', 'RZ25-BX4R-K3T7-WQ6N',
  'RZ25-LH9Y-P1V2-MJ5K', 'RZ25-VT6Q-W4N8-RX3L', 'RZ25-YN2M-L7K9-BH1P',
  'RZ25-QW5V-T3R6-FJ8X', 'RZ25-KH8L-P2M4-NY7D', 'RZ25-RJ1T-V9Q3-WB6K',
  'RZ25-XP4N-L6W8-MH2Y', 'RZ25-FV7K-T1R5-QN9J', 'RZ25-BM3Q-W8P2-LX6H',
  'RZ25-YT9L-V4K7-RN1D', 'RZ25-NH6W-P3M9-XQ2B', 'RZ25-KL2V-T8R4-YJ7F',
  'RZ25-QX5M-W1P6-BH9N', 'RZ25-RH8T-L3V2-NK4Y', 'RZ25-VJ1Q-P7W9-MX5D',
  'RZ25-WT4K-L2N6-RB8H', 'RZ25-YP9V-T5M3-QJ1X', 'RZ25-BN6L-W8R2-FH4K',
  'RZ25-MX3T-P1V7-NY9Q', 'RZ25-LJ5W-K4Q8-RH2D', 'RZ25-QH8M-V2T6-BX1N',
  'RZ25-KT1P-L9W4-YJ7R', 'RZ25-NV6Q-M3R8-XH5F', 'RZ25-RW2L-T7K1-BN9Y',
  'RZ25-XH5V-P4M6-QT8J', 'RZ25-FN9K-W1L3-RY2D', 'RZ25-YQ3T-V8P5-MH7X',
  'RZ25-BL6W-K2R9-NJ4F', 'RZ25-VX1M-T4Q7-LH8P', 'RZ25-QJ8N-W5V2-RK3Y',
  'RZ25-KH2L-P9T6-BX4D', 'RZ25-NM7V-L1W8-YQ5J', 'RZ25-RT4K-P3M9-XN6H',
  'RZ25-WJ9Q-V2L5-BH1T', 'RZ25-YV6P-T8K3-MR7N', 'RZ25-LX2W-M4Q9-FJ5D',
  'RZ25-QN5T-L7V1-RH8K', 'RZ25-BH9M-W3P6-YX2J', 'RZ25-KV1L-T5R8-NQ4F',
  'RZ25-XP7W-M2K9-BH6Y', 'RZ25-FT4Q-V8L3-RN1D', 'RZ25-YM6K-P1W7-QX9H',
  'RZ25-NH3V-L5T2-BJ8R', 'RZ25-RQ8W-M4P6-XK1N', 'RZ25-VL2T-K9R5-YH7F',
  'RZ25-WT5M-P3V8-NJ2Q', 'RZ25-BK9L-T1W4-RX6H', 'RZ25-QX3P-V7M2-FN8Y',
  'RZ25-YH6T-L4K9-BW1D', 'RZ25-KN2V-W8Q5-MR3J', 'RZ25-LJ7M-P1T6-XH9F',
  'RZ25-RV4K-L3W8-QN2Y', 'RZ25-XW9T-M5P1-BH7D', 'RZ25-FH2Q-V8K4-RJ6N',
  'RZ25-YT5L-W1M9-NX3P', 'RZ25-BM8V-P4R2-QH7K', 'RZ25-NH1W-T6L9-YJ3F',
  'RZ25-QK4M-V2P7-RX8D', 'RZ25-KX7T-L5W3-BN1H', 'RZ25-VJ2P-M8Q4-FH6Y',
  'RZ25-WT9K-V1R5-NL3J', 'RZ25-YP3L-T7M2-QX6D', 'RZ25-BV6W-K4P9-RH1N',
  'RZ25-LH8Q-M2V5-XJ7F', 'RZ25-RN1T-W9L4-YK3P', 'RZ25-XM5V-P3K8-BH2Q',
  'RZ25-FJ7W-T2R6-NX9D', 'RZ25-YK4L-V8M1-QH5J', 'RZ25-QT2P-W5K7-RN3F',
  'RZ25-BW9M-L1V4-XH8Y', 'RZ25-NH6K-T3P9-RJ2D', 'RZ25-KL1V-M7W5-YX4Q',
  'RZ25-VX8T-P2K6-BN9H', 'RZ25-RH3Q-L5M8-FJ1W', 'RZ25-WT7V-K9P2-NX6Y',
  'RZ25-YJ4M-W1T8-QH3D'
];

// تهيئة المفاتيح
testKeys.forEach(key => {
  licenses.set(key, {
    key: key,
    status: 'unused',
    hwid: null,
    email: null,
    activated_at: null,
    created_at: new Date().toISOString()
  });
});

console.log('✅ تم تهيئة', testKeys.length, 'مفاتيح تجريبية');

// نقطة التفعيل
app.post('/activate', (req, res) => {
  const { key, hwid, email } = req.body;
  
  if (!key || !hwid) {
    return res.status(400).json({ 
      error: 'missing_key_or_hwid',
      message: 'المفتاح ومعرف الجهاز مطلوبان'
    });
  }

  console.log('📥 طلب تفعيل:', { key, hwid: hwid.substring(0, 10) + '...', email });

  const license = licenses.get(key);
  
  if (!license) {
    console.log('❌ مفتاح غير صالح:', key);
    return res.status(404).json({ 
      error: 'invalid_key',
      message: 'مفتاح التفعيل غير صحيح'
    });
  }

  // حالة 1: المفتاح غير مستخدم
  if (license.status === 'unused') {
    const now = new Date().toISOString();
    license.status = 'active';
    license.hwid = hwid;
    license.email = email || null;
    license.activated_at = now;
    
    console.log('✅ تفعيل ناجح:', key);
    return res.json({ 
      success: true, 
      message: 'تم التفعيل بنجاح',
      activated_at: now 
    });
  }

  // حالة 2: المفتاح مفعّل على نفس الجهاز
  if (license.hwid === hwid) {
    console.log('✅ تفعيل موجود مسبقاً:', key);
    return res.json({ 
      success: true, 
      message: 'المفتاح مفعّل مسبقاً على هذا الجهاز',
      activated_at: license.activated_at 
    });
  }
  
  // حالة 3: المفتاح مفعّل على جهاز مختلف
  console.log('❌ المفتاح مستخدم على جهاز آخر:', key);
  return res.status(403).json({ 
    error: 'key_used_on_another_device',
    message: 'هذا المفتاح مستخدم على جهاز آخر',
    hwid: license.hwid 
  });
});

// نقطة التحقق
app.post('/verify', (req, res) => {
  const { key, hwid } = req.body;
  
  if (!key || !hwid) {
    return res.status(400).json({ 
      error: 'missing_key_or_hwid',
      message: 'المفتاح ومعرف الجهاز مطلوبان'
    });
  }

  const license = licenses.get(key);
  
  if (!license || license.hwid !== hwid) {
    return res.status(404).json({ 
      valid: false,
      message: 'التفعيل غير صالح'
    });
  }
  
  if (license.status === 'active') {
    return res.json({ 
      valid: true,
      message: 'التفعيل صالح',
      activated_at: license.activated_at
    });
  }
  
  return res.status(403).json({ 
    valid: false,
    message: 'المفتاح غير نشط'
  });
});

// لوحة الإدارة
app.get('/admin/licenses', (req, res) => {
  const allLicenses = Array.from(licenses.values());
  res.json(allLicenses);
});

// إعادة تعيين مفتاح
app.post('/admin/reset', (req, res) => {
  const { key, adminPassword } = req.body;
  
  if (adminPassword !== 'admin123') {
    return res.status(401).json({ error: 'unauthorized' });
  }
  
  const license = licenses.get(key);
  
  if (!license) {
    return res.status(404).json({ error: 'key_not_found' });
  }
  
  license.status = 'unused';
  license.hwid = null;
  license.email = null;
  license.activated_at = null;
  
  console.log('🔄 تم إعادة تعيين المفتاح:', key);
  return res.json({ success: true, message: 'تم إعادة تعيين المفتاح' });
});

// بدء الخادم
const PORT = process.env.PORT || 10000;
const HOST = '0.0.0.0';

console.log('🔧 Starting server...');
console.log('🔧 PORT:', PORT);
console.log('🔧 HOST:', HOST);

app.listen(PORT, HOST, () => {
  console.log('🚀 خادم التراخيص يعمل على المنفذ', PORT);
  console.log('📍 Host:', HOST);
  console.log('📍 نقطة التفعيل: /activate');
  console.log('📍 نقطة التحقق: /verify');
  console.log('📍 لوحة الإدارة: /admin/licenses');
}).on('error', (err) => {
  console.error('❌ خطأ في بدء الخادم:', err);
  process.exit(1);
});
