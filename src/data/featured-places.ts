// Featured landmarks. Text is deliberately general; every entry is "Pending Verification" until sourced.
export type Featured = {
  slug: string; name_th: string; name_en: string; district_th: string; district_slug: string;
  summary: string; detail: string[]; imageId: string; crop?: string; category: string;
};
export const featuredPlaces: Featured[] = [
  { slug: 'phra-that-phanom', name_th: 'พระธาตุพนมวรมหาวิหาร', name_en: 'Phra That Phanom Woramahawihan', district_th: 'ธาตุพนม', district_slug: 'that-phanom',
    summary: 'พระธาตุเจดีย์คู่บ้านคู่เมือง ศูนย์รวมศรัทธาของพุทธศาสนิกชนในภูมิภาคลุ่มน้ำโขง', imageId: 'phra-that-phanom-gate-01', category: 'attractions',
    detail: ['พระธาตุพนมเป็นปูชนียสถานสำคัญของจังหวัดนครพนม ตั้งอยู่ที่วัดพระธาตุพนมวรมหาวิหาร อำเภอธาตุพนม และเป็นที่เคารพสักการะของผู้คนทั้งสองฝั่งโขง.', 'ผู้ที่เดินทางไปสักการะควรแต่งกายสุภาพและปฏิบัติตามระเบียบของวัด.'] },
  { slug: 'vietnamese-clock-tower', name_th: 'หอนาฬิกาเวียดนามอนุสรณ์', name_en: 'Vietnamese Memorial Clock Tower', district_th: 'เมืองนครพนม', district_slug: 'mueang-nakhon-phanom',
    summary: 'แลนด์มาร์กกลางเมืองนครพนม สะท้อนความสัมพันธ์ไทย–เวียดนามในพื้นที่', imageId: 'vietnamese-memorial-clock-tower-dusk', crop: 'center 20%', category: 'attractions',
    detail: ['หอนาฬิกาเวียดนามอนุสรณ์ตั้งอยู่ในตัวเมืองนครพนม เป็นจุดหมายที่นักท่องเที่ยวนิยมแวะถ่ายภาพ โดยเฉพาะช่วงพลบค่ำที่หอประดับไฟ.', 'ย่านโดยรอบมีอาคารเก่าและร้านค้าท้องถิ่นให้เดินเล่น.'] },
  { slug: 'st-anna-nong-saeng', name_th: 'โบสถ์นักบุญอันนา หนองแสง', name_en: 'Saint Anna Nong Saeng Church', district_th: 'เมืองนครพนม', district_slug: 'mueang-nakhon-phanom',
    summary: 'โบสถ์คริสต์หอคู่ โดดเด่นด้วยสถาปัตยกรรมเฉพาะตัว ในเขตเมืองนครพนม', imageId: 'st-anna-nong-saeng-church-aerial', category: 'attractions',
    detail: ['โบสถ์นักบุญอันนา หนองแสง เป็นศาสนสถานของชุมชนคริสต์ในนครพนม มีหอสองหอเชื่อมด้วยสะพานโค้ง.', 'หากต้องการเข้าชมภายใน ควรสอบถามเวลาและข้อปฏิบัติจากทางโบสถ์ก่อนเดินทาง.'] },
  { slug: 'phaya-si-sattanakharat-plaza', name_th: 'ลานพญาศรีสัตตนาคราช', name_en: 'Phaya Si Satta Nakharat Plaza', district_th: 'เมืองนครพนม', district_slug: 'mueang-nakhon-phanom',
    summary: 'ลานริมแม่น้ำโขงกลางเมืองนครพนม จุดชมวิวและสักการะพญาศรีสัตตนาคราช', imageId: 'phaya-si-sattanakharat-plaza-aerial', category: 'attractions',
    detail: ['ลานพญาศรีสัตตนาคราชตั้งอยู่ริมแม่น้ำโขงในเมืองนครพนม เป็นจุดที่ผู้คนมาสักการะ เดินเล่น และชมวิวแม่น้ำโขง.', 'ริมโขงยามเช้าและเย็นเป็นช่วงที่บรรยากาศน่าเดินที่สุด.'] },
  { slug: 'third-friendship-bridge', name_th: 'สะพานมิตรภาพไทย–ลาว แห่งที่ 3', name_en: 'Third Thai–Lao Friendship Bridge', district_th: 'เมืองนครพนม', district_slug: 'mueang-nakhon-phanom',
    summary: 'สะพานข้ามแม่น้ำโขงเชื่อมนครพนมกับแขวงคำม่วน สปป.ลาว', imageId: 'third-friendship-bridge-sunrise', crop: 'center 60%', category: 'attractions',
    detail: ['สะพานมิตรภาพไทย–ลาว แห่งที่ 3 เชื่อมจังหวัดนครพนมกับแขวงคำม่วน ประเทศลาว เป็นเส้นทางสำคัญด้านการค้าและการท่องเที่ยวข้ามโขง.', 'ผู้ที่จะข้ามแดนควรตรวจสอบเอกสารและเวลาทำการของด่านล่วงหน้า.'] },
];
