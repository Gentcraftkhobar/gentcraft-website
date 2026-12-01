/* ==========================================================================
   GENT CRAFT SALON — WEBSITE CONTENT (edit this file to update the site)
   --------------------------------------------------------------------------
   • settings : phone, WhatsApp, Instagram, address, map, hours, email
   • services : name (EN/AR), description, price (SAR), duration (minutes), photo
   • barbers  : name, title, photo, working days (0=Sun … 6=Sat), shift, break
   • offers   : promotional banners
   • GALLERY  : gallery photos (category: cuts | beard | salon)
   Photos: put your files in /img/ and write e.g. 'img/haircut-1.jpg'
   ========================================================================== */
const img = (id, w = 900) => (/^(https?:)?\/\//.test(id) || id.startsWith('img/')) ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

window.SITE = {
  settings: { salon_name: 'Gent Craft Salon', salon_name_ar: 'صالون جنت كرافت', phone: '+966 50 000 0000', whatsapp: '966500000000', instagram: 'gentcraftsalon',
    address_en: 'Al Khobar, Eastern Province, Saudi Arabia', address_ar: 'الخبر، المنطقة الشرقية، المملكة العربية السعودية',
    map_query: 'Al Khobar, Saudi Arabia', hours_en: 'Sat – Thu: 10:00 AM – 11:30 PM\nFriday: 2:00 PM – 11:30 PM', hours_ar: 'السبت – الخميس: ١٠:٠٠ ص – ١١:٣٠ م\nالجمعة: ٢:٠٠ م – ١١:٣٠ م', slot_minutes: '30', email: 'info@gentcraft.site' },
  services: [
    [1, "Men's Haircut", 'قص شعر رجالي', 'Precision cut tailored to your face shape, finished with a hot-towel neck shave.', 'قصة دقيقة تناسب شكل وجهك، مع تنظيف الرقبة بالمنشفة الساخنة.', 20, 30, 'photo-1503951914875-452162b0f3f1'],
    [2, 'Hair Styling', 'تصفيف الشعر', 'Blow-dry and styling with premium pomades, clays or wax for any occasion.', 'تجفيف وتصفيف بمنتجات فاخرة لكل المناسبات.', 20, 20, 'photo-1622286342621-4bd786c2447c'],
    [3, 'Beard Trimming', 'تهذيب اللحية', 'Shape, line-up and trim with straight-razor edges and beard oil finish.', 'تشكيل وتحديد اللحية بالموس مع زيت اللحية.', 20, 20, 'photo-1621605815971-fbc98d665033'],
    [4, 'Beard Shaving', 'حلاقة اللحية', 'Traditional hot-towel straight-razor shave for the smoothest finish.', 'حلاقة تقليدية بالموس والمنشفة الساخنة لنعومة فائقة.', 20, 20, 'photo-1599351431202-1e0f0137899a'],
    [5, 'Hair Wash', 'غسيل الشعر', 'Deep-cleansing shampoo and conditioner with a relaxing scalp rinse.', 'غسيل عميق بالشامبو والبلسم مع تدليك خفيف لفروة الرأس.', 20, 15, 'photo-1672642150262-6edcbffa463e'],
    [6, 'Hair Colouring', 'صبغ الشعر', 'Natural-looking colour, grey blending or full colour by our specialists.', 'صبغة طبيعية أو تغطية الشيب على يد مختصين.', 40, 60, 'photo-1635273051937-a0ddef9573b6'],
    [7, 'Facial Treatment', 'تنظيف البشرة', 'Deep cleansing facial with steam, scrub and mask for refreshed skin.', 'تنظيف عميق للبشرة بالبخار والتقشير والماسك.', 50, 45, 'photo-1728949202477-bad2935775cb'],
    [8, 'Hair Spa', 'حمام زيت وسبا الشعر', 'Nourishing oil and keratin therapy to restore strength and shine.', 'علاج مغذٍّ بالزيوت والكيراتين لاستعادة قوة ولمعان الشعر.', 50, 45, 'photo-1653875700329-a7c8aca94c95'],
    [9, 'Head Massage', 'مساج الرأس', 'Relaxing head, neck and shoulder massage to melt away stress.', 'مساج مريح للرأس والرقبة والكتفين للتخلص من التوتر.', 25, 20, 'photo-1542848285-4777eb2a621e'],
    [10, 'Kids Haircut', 'قص شعر الأطفال', 'Patient, friendly cuts for boys under 12 in a comfortable setting.', 'قصات ممتعة وهادئة للأولاد دون 12 سنة.', 30, 25, 'photo-1596728325488-58c87691e9af'],
    [11, 'Hair & Beard Package', 'باقة الشعر واللحية', 'Haircut, beard sculpting, hot towel and styling — the complete look.', 'قص الشعر وتشكيل اللحية والمنشفة الساخنة والتصفيف — إطلالة متكاملة.', 35, 50, 'photo-1585747860715-2ba37e788b70'],
  ].map(([id, name_en, name_ar, desc_en, desc_ar, price, duration, image]) => ({ id, name_en, name_ar, desc_en, desc_ar, price, duration, image: img(image) })),
  barbers: [
    { id: 1, name_en: 'Ahmed Al-Harbi', name_ar: 'أحمد الحربي', title_en: 'Master Barber · 12 yrs', title_ar: 'حلاق محترف · ١٢ سنة', photo: img('photo-1534297635766-a262cdcb8ee4', 500), work_days: '0,1,2,3,4,6', start_time: '10:00', end_time: '22:00', break_start: '15:00', break_end: '16:00' },
    { id: 2, name_en: 'Omar Khalid', name_ar: 'عمر خالد', title_en: 'Fade & Beard Specialist', title_ar: 'متخصص التدريج واللحية', photo: img('photo-1517832606299-7ae9b720a186', 500), work_days: '0,1,2,3,5,6', start_time: '12:00', end_time: '23:00', break_start: '17:00', break_end: '17:30' },
    { id: 3, name_en: 'Yousef Rahman', name_ar: 'يوسف رحمن', title_en: 'Colour & Skin Care', title_ar: 'الصبغة والعناية بالبشرة', photo: img('photo-1512690459411-b9245aed614b', 500), work_days: '1,2,3,4,5,6', start_time: '14:00', end_time: '23:30', break_start: '', break_end: '' },
  ],
  offers: [],   // add offer banners here later; the Offers section hides itself when empty
};

// Gallery photos (category: cuts | beard | salon). Replace URLs with your own salon photos in /public/img/.
window.GALLERY = [
  { c: 'cuts', src: 'photo-1622286342621-4bd786c2447c', en: 'Textured crop', ar: 'قصة كروب' },
  { c: 'salon', src: 'photo-1503951914875-452162b0f3f1', en: 'Our chairs', ar: 'كراسي الصالون' },
  { c: 'beard', src: 'photo-1621605815971-fbc98d665033', en: 'Beard sculpt', ar: 'تشكيل اللحية' },
  { c: 'cuts', src: 'photo-1605497788044-5a32c7078486', en: 'Skin fade', ar: 'تدريج ناعم' },
  { c: 'beard', src: 'photo-1599351431202-1e0f0137899a', en: 'Hot towel shave', ar: 'حلاقة بالمنشفة الساخنة' },
  { c: 'salon', src: 'photo-1585747860715-2ba37e788b70', en: 'The lounge', ar: 'صالة الانتظار' },
  { c: 'cuts', src: 'photo-1593702275687-f8b402bf1fb5', en: 'Classic taper', ar: 'قصة كلاسيكية' },
  { c: 'beard', src: 'photo-1512690459411-b9245aed614b', en: 'Line-up', ar: 'تحديد اللحية' },
];
