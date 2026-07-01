# Yacht Showroom API

โปรเจกต์นี้เป็น back-end แบบง่ายด้วย `Node.js` + `Express`
สำหรับเว็บไซต์โชว์รูมเรือ Yacht โดยยัง **ไม่ใช้ฐานข้อมูล**

## สิ่งที่มีให้

- ข้อมูลเรือ Yacht 10 ลำ
- API สำหรับดึงรายการเรือ
- API สำหรับดึงรายละเอียดเรือทีละลำ
- API สำหรับรับข้อมูลจาก front-end แบบชั่วคราวในหน่วยความจำ
- ข้อมูลเรือแต่ละลำมี `name`, `builder`, `yearBuilt`, `lengthMeters`, `maxSpeedKnots`, `guests`, `crew`, และ `price`

## วิธีรัน

ติดตั้งแพ็กเกจ:

```bash
npm install
```

เริ่มเซิร์ฟเวอร์:

```bash
npm start
```

หรือโหมดพัฒนา:

```bash
npm run dev
```

## API ที่ใช้

- `GET /health` ตรวจสอบว่าเซิร์ฟเวอร์ทำงานอยู่
- `GET /api/yachts` ดูเรือทั้งหมด
- `GET /api/yachts/:id` ดูเรือทีละลำ
- `GET /api/yachts/id/:id` ดูเรือทีละลำแบบระบุคำว่า `id` ในเส้นทาง
- `POST /api/inquiries` รับข้อมูลจาก front-end
- `GET /api/inquiries` ดูข้อมูลที่ส่งเข้ามา

## ตัวอย่างการส่งข้อมูล

```json
{
  "name": "Somchai",
  "email": "somchai@example.com",
  "yachtId": "koru",
  "message": "ขอข้อมูลเพิ่มเติมเกี่ยวกับเรือลำนี้"
}
```

## หมายเหตุ

- ข้อมูลเรือเป็นข้อมูลสาธารณะจากแหล่งอ้างอิงออนไลน์
- ราคาบางลำเป็น `original cost` หรือ `reported value`
- เพราะยังไม่ใช้ฐานข้อมูล ข้อมูลที่ส่งเข้า `POST /api/inquiries` จะหายเมื่อปิดเซิร์ฟเวอร์

## แหล่งข้อมูล

- [Azzam](https://en.wikipedia.org/wiki/Azzam_(2013_yacht))
- [Eclipse](https://en.wikipedia.org/wiki/Eclipse_(yacht))
- [Octopus](https://en.wikipedia.org/wiki/Octopus_(yacht))
- [Rising Sun](https://fr.wikipedia.org/wiki/Rising_Sun_(yacht))
- [Serene](https://en.wikipedia.org/wiki/Serene_(yacht))
- [Dilbar](https://en.wikipedia.org/wiki/Dilbar_(yacht))
- [Lady Moura](https://en.wikipedia.org/wiki/Lady_Moura)
- [Alfa Nero](https://en.wikipedia.org/wiki/Alfa_Nero)
- [Koru](https://en.wikipedia.org/wiki/Koru_(yacht))
- [Luminance](https://en.wikipedia.org/wiki/Luminance_(yacht))

## คู่มือสำหรับ front-end

อ่านคู่มือใช้งานแบบละเอียดได้ที่ [docs/FRONTEND_GUIDE.md](D:/MySuperYacht/docs/FRONTEND_GUIDE.md)
