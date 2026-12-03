// Keep in sync with supabase/schema.sql seed.
export const districts = [
 ['mueang-nakhon-phanom','เมืองนครพนม','Mueang Nakhon Phanom'],['that-phanom','ธาตุพนม','That Phanom'],
 ['renu-nakhon','เรณูนคร','Renu Nakhon'],['pla-pak','ปลาปาก','Pla Pak'],['tha-uthen','ท่าอุเทน','Tha Uthen'],
 ['ban-phaeng','บ้านแพง','Ban Phaeng'],['na-kae','นาแก','Na Kae'],['si-songkhram','ศรีสงคราม','Si Songkhram'],
 ['na-wa','นาหว้า','Na Wa'],['phon-sawan','โพนสวรรค์','Phon Sawan'],['na-thom','นาทม','Na Thom'],['wang-yang','วังยาง','Wang Yang'],
] as const;
export const categories = [
 ['restaurants','ร้านอาหาร','Restaurants'],['cafes-drinks','คาเฟ่และเครื่องดื่ม','Cafés & Drinks'],
 ['buffet-grills','บุฟเฟต์และปิ้งย่าง','Buffet & Grills'],['hotels-stays','โรงแรมและที่พัก','Hotels & Stays'],
 ['attractions','สถานที่ท่องเที่ยว','Attractions & Tourism'],['shopping-markets','แหล่งช้อปปิ้งและตลาด','Shopping & Markets'],
 ['transportation','การเดินทางและขนส่ง','Transportation'],['healthcare','โรงพยาบาลและบริการสุขภาพ','Healthcare'],
 ['local-services','บริการในท้องถิ่น','Local Services'],['events-activities','กิจกรรมและเทศกาล','Events & Activities'],
 ['lifestyle-family','ไลฟ์สไตล์และครอบครัว','Lifestyle & Family'],['travel-essentials','ข้อมูลจำเป็นสำหรับนักท่องเที่ยว','Travel Essentials'],
] as const;
