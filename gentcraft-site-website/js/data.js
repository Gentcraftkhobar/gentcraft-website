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
    address_en: 'King Saud Street, Al Faisaliyah District, Dammam, Saudi Arabia', address_ar: 'شارع الملك سعود، حي الفيصلية، الدمام، المملكة العربية السعودية',
    map_query: 'Dammam, Saudi Arabia', hours_en: 'Sat – Thu: 10:00 AM – 11:30 PM\nFriday: 2:00 PM – 11:30 PM', hours_ar: 'السبت – الخميس: ١٠:٠٠ ص – ١١:٣٠ م\nالجمعة: ٢:٠٠ م – ١١:٣٠ م', slot_minutes: '30', email: 'info@gentcraft.site' },
  services: [
    [1, "Men's Haircut", 'قص شعر رجالي', 'Precision cut tailored to your face shape, finished with a hot-towel neck shave.', 'قصة دقيقة تناسب شكل وجهك، مع تنظيف الرقبة بالمنشفة الساخنة.', 60, 30, 'photo-1503951914875-452162b0f3f1'],
    [2, 'Hair Styling', 'تصفيف الشعر', 'Blow-dry and styling with premium pomades, clays or wax for any occasion.', 'تجفيف وتصفيف بمنتجات فاخرة لكل المناسبات.', 40, 20, 'photo-1622286342621-4bd786c2447c'],
    [3, 'Beard Trimming', 'تهذيب اللحية', 'Shape, line-up and trim with straight-razor edges and beard oil finish.', 'تشكيل وتحديد اللحية بالموس مع زيت اللحية.', 40, 20, 'photo-1621605815971-fbc98d665033'],
    [4, 'Beard Shaving', 'حلاقة اللحية', 'Traditional hot-towel straight-razor shave for the smoothest finish.', 'حلاقة تقليدية بالموس والمنشفة الساخنة لنعومة فائقة.', 35, 20, 'photo-1599351431202-1e0f0137899a'],
    [5, 'Hair Wash', 'غسيل الشعر', 'Deep-cleansing shampoo and conditioner with a relaxing scalp rinse.', 'غسيل عميق بالشامبو والبلسم مع تدليك خفيف لفروة الرأس.', 20, 15, 'photo-1580618672591-eb180b1a973f'],
    [6, 'Hair Colouring', 'صبغ الشعر', 'Natural-looking colour, grey blending or full colour by our specialists.', 'صبغة طبيعية أو تغطية الشيب على يد مختصين.', 120, 60, 'photo-1595476108010-b4d1f102b1b1'],
    [7, 'Facial Treatment', 'تنظيف البشرة', 'Deep cleansing facial with steam, scrub and mask for refreshed skin.', 'تنظيف عميق للبشرة بالبخار والتقشير والماسك.', 90, 45, 'photo-1570172619644-dfd03ed5d881'],
    [8, 'Hair Spa', 'حمام زيت وسبا الشعر', 'Nourishing oil and keratin therapy to restore strength and shine.', 'علاج مغذٍّ بالزيوت والكيراتين لاستعادة قوة ولمعان الشعر.', 100, 45, 'photo-1519699047748-de8e457a634e'],
    [9, 'Head Massage', 'مساج الرأس', 'Relaxing head, neck and shoulder massage to melt away stress.', 'مساج مريح للرأس والرقبة والكتفين للتخلص من التوتر.', 50, 20, 'photo-1544161515-4ab6ce6db874'],
    [10, 'Kids Haircut', 'قص شعر الأطفال', 'Patient, friendly cuts for boys under 12 in a comfortable setting.', 'قصات ممتعة وهادئة للأولاد دون 12 سنة.', 40, 25, 'photo-1596728325488-58c87691e9af'],
    [11, 'Hair & Beard Package', 'باقة الشعر واللحية', 'Haircut, beard sculpting, hot towel and styling — the complete look.', 'قص الشعر وتشكيل اللحية والمنشفة الساخنة والتصفيف — إطلالة متكاملة.', 90, 50, 'photo-1585747860715-2ba37e788b70'],
  ].map(([id, name_en, name_ar, desc_en, desc_ar, price, duration, image]) => ({ id, name_en, name_ar, desc_en, desc_ar, price, duration, image: img(image) })),
  barbers: [
    { id: 1, name_en: 'Ahmed Al-Harbi', name_ar: 'أحمد الحربي', title_en: 'Master Barber · 12 yrs', title_ar: 'حلاق محترف · ١٢ سنة', photo: img('photo-1534297635766-a262cdcb8ee4', 500), work_days: '0,1,2,3,4,6', start_time: '10:00', end_time: '22:00', break_start: '15:00', break_end: '16:00' },
    { id: 2, name_en: 'Omar Khalid', name_ar: 'عمر خالد', title_en: 'Fade & Beard Specialist', title_ar: 'متخصص التدريج واللحية', photo: img('photo-1517832606299-7ae9b720a186', 500), work_days: '0,1,2,3,5,6', start_time: '12:00', end_time: '23:00', break_start: '17:00', break_end: '17:30' },
    { id: 3, name_en: 'Yousef Rahman', name_ar: 'يوسف رحمن', title_en: 'Colour & Skin Care', title_ar: 'الصبغة والعناية بالبشرة', photo: img('photo-1512690459411-b9245aed614b', 500), work_days: '1,2,3,4,5,6', start_time: '14:00', end_time: '23:30', break_start: '', break_end: '' },
  ],
  offers: [
    { id: 1, title_en: 'Haircut + Beard Package', title_ar: 'باقة قص الشعر + اللحية', desc_en: 'Full haircut, beard sculpt and hot towel finish.', desc_ar: 'قص كامل وتشكيل اللحية مع المنشفة الساخنة.', badge_en: 'Best Seller', badge_ar: 'الأكثر طلباً', price_text: '85 SAR', image: img('photo-1585747860715-2ba37e788b70') },
    { id: 2, title_en: 'First Visit Discount', title_ar: 'خصم الزيارة الأولى', desc_en: 'New to Gent Craft? Enjoy 20% off any service on your first visit.', desc_ar: 'زيارتك الأولى؟ استمتع بخصم ٢٠٪ على أي خدمة.', badge_en: '20% OFF', badge_ar: 'خصم ٢٠٪', price_text: '-20%', image: img('photo-1503951914875-452162b0f3f1') },
    { id: 3, title_en: 'Monthly Grooming Membership', title_ar: 'باقة العناية الشهرية', desc_en: '4 haircuts + 4 beard trims per month, priority booking.', desc_ar: '٤ قصات + ٤ تهذيب لحية شهرياً مع أولوية الحجز.', badge_en: 'Save 25%', badge_ar: 'وفّر ٢٥٪', price_text: '299 SAR / month', image: img('photo-1605497788044-5a32c7078486') },
    { id: 4, title_en: 'Weekend Special', title_ar: 'عرض نهاية الأسبوع', desc_en: 'Every Friday & Saturday: free head massage with any package.', desc_ar: 'كل جمعة وسبت: مساج رأس مجاني مع أي باقة.', badge_en: 'Fri & Sat', badge_ar: 'الجمعة والسبت', price_text: 'FREE massage', image: img('photo-1544161515-4ab6ce6db874') },
  ],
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
