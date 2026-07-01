# Front-end Usage Guide

คู่มือนี้เขียนสำหรับทีม front-end ที่จะเรียกใช้งาน API ของเว็บไซต์โชว์รูมเรือ Yacht
โดยเน้นวิธีใช้งานแบบง่าย อ่านเร็ว และเอาไปต่อกับหน้าเว็บได้ทันที

## 1. ภาพรวมระบบ

ตอนนี้ back-end ของโปรเจกต์นี้ยัง **ไม่ใช้ฐานข้อมูล**
ข้อมูลเรือถูกเก็บเป็นไฟล์ static ในฝั่ง server

สิ่งที่ front-end ทำได้:

- ดึงรายการเรือทั้งหมด
- ค้นหาเรือทีละลำด้วย `id`
- กรองข้อมูลเบื้องต้นจาก query string
- ส่งฟอร์มสอบถามข้อมูลเข้ามาเก็บในหน่วยความจำชั่วคราว

หมายเหตุ:

- ข้อมูลที่ส่งเข้า `POST /api/inquiries` จะหายเมื่อปิดเซิร์ฟเวอร์
- ถ้าต้องการเก็บถาวร ควรต่อฐานข้อมูลในอนาคต

## 2. URL ของ API

ถ้ารันบนเครื่องตัวเอง:

```text
http://localhost:3000
```

ถ้ามีการ deploy ไปเซิร์ฟเวอร์อื่น ให้เปลี่ยน `localhost` เป็น URL จริงของระบบ

## 3. โครงสร้างข้อมูลเรือ

ข้อมูลเรือ 1 ลำจะมีหน้าตาประมาณนี้:

```json
{
  "id": "koru",
  "name": "Koru",
  "builder": "Oceanco",
  "yearBuilt": 2022,
  "lengthMeters": 127,
  "maxSpeedKnots": 20,
  "guests": 18,
  "crew": 36,
  "price": {
    "amount": 500000000,
    "currency": "USD",
    "label": "$500 million",
    "note": "reported cost"
  },
  "sources": [
    "https://en.wikipedia.org/wiki/Koru_(yacht)"
  ]
}
```

### ความหมายของแต่ละฟิลด์

- `id` ใช้สำหรับเรียกข้อมูลเรือทีละลำ
- `name` ชื่อเรือ
- `builder` ชื่อบริษัทที่ผลิตเรือ
- `yearBuilt` ปีที่สร้าง
- `lengthMeters` ความยาวเป็นเมตร
- `maxSpeedKnots` ความเร็วสูงสุดเป็น knots
- `guests` จำนวนผู้โดยสาร
- `crew` จำนวนลูกเรือ
- `price.amount` ราคาตัวเลขแบบเต็ม
- `price.label` ราคาที่เขียนให้อ่านง่าย
- `price.note` คำอธิบายว่าเป็นราคาแบบใด

## 4. API ที่ front-end ใช้งานบ่อย

### 4.0 เปิดคู่มือสรุปเร็ว

`GET /superhelp`

เส้นนี้เหมาะสำหรับ:

- ดูภาพรวม API แบบสั้น
- เช็ก base URL
- ดูตัวอย่าง body สำหรับส่งฟอร์ม

### 4.1 ดูเรือทั้งหมด

`GET /api/yachts`

ตัวอย่าง:

```bash
GET http://localhost:3000/api/yachts
```

ตัวอย่าง response:

```json
{
  "total": 10,
  "items": [
    {
      "id": "koru",
      "name": "Koru"
    }
  ]
}
```

> ในความจริง `items` จะมีข้อมูลครบของเรือแต่ละลำ ไม่ได้มีแค่ `id` กับ `name`

### 4.2 ดูเรือทีละลำด้วย ID

ใช้ได้ 2 แบบ:

- `GET /api/yachts/:id`
- `GET /api/yachts/id/:id`

ตัวอย่าง:

```bash
GET http://localhost:3000/api/yachts/koru
GET http://localhost:3000/api/yachts/id/koru
```

ตัวอย่าง response:

```json
{
  "id": "koru",
  "name": "Koru",
  "builder": "Oceanco",
  "yearBuilt": 2022,
  "lengthMeters": 127,
  "maxSpeedKnots": 20,
  "guests": 18,
  "crew": 36,
  "price": {
    "amount": 500000000,
    "currency": "USD",
    "label": "$500 million",
    "note": "reported cost"
  }
}
```

ถ้าไม่พบข้อมูล:

```json
{
  "message": "ไม่พบข้อมูลเรือลำนี้"
}
```

### 4.3 ส่งข้อมูลจากฟอร์มสอบถาม

`POST /api/inquiries`

ฟิลด์ที่ต้องส่ง:

- `name`
- `email`
- `yachtId`

ฟิลด์เสริม:

- `message`

ตัวอย่าง body:

```json
{
  "name": "Somchai",
  "email": "somchai@example.com",
  "yachtId": "koru",
  "message": "ขอข้อมูลเพิ่มเติมเกี่ยวกับเรือลำนี้"
}
```

ตัวอย่าง response สำเร็จ:

```json
{
  "message": "บันทึกข้อมูลเรียบร้อย",
  "data": {
    "id": "uuid-string",
    "name": "Somchai",
    "email": "somchai@example.com",
    "yachtId": "koru",
    "yachtName": "Koru",
    "message": "ขอข้อมูลเพิ่มเติมเกี่ยวกับเรือลำนี้",
    "createdAt": "2026-07-01T03:12:24.848Z"
  }
}
```

ถ้าส่งข้อมูลไม่ครบ:

```json
{
  "message": "กรุณาส่ง name, email และ yachtId ให้ครบ"
}
```

ถ้า `yachtId` ไม่ตรงกับข้อมูลจริง:

```json
{
  "message": "yachtId ไม่ถูกต้อง"
}
```

### 4.4 ดูรายการที่ front-end ส่งเข้ามา

`GET /api/inquiries`

เหมาะสำหรับหน้าแอดมินหรือ debug

## 5. Query สำหรับกรองข้อมูล

### 5.1 กรองตามราคา

```text
GET /api/yachts?minPriceUsd=200000000
```

จะดึงเฉพาะเรือที่มีราคามากกว่าหรือเท่ากับค่าที่ระบุ

### 5.2 กรองตามบริษัทผู้ผลิต

```text
GET /api/yachts?builder=Lurssen
```

### 5.3 ค้นหาด้วยคำค้น

```text
GET /api/yachts?search=Koru
```

สามารถค้นจาก `name` และ `builder`

### 5.4 ใช้ร่วมกันได้

```text
GET /api/yachts?builder=Lurssen&minPriceUsd=300000000
```

## 6. ตัวอย่างการเรียกใช้จาก front-end

### 6.1 ใช้ `fetch`

```js
async function loadYachts() {
  const response = await fetch("http://localhost:3000/api/yachts");
  const data = await response.json();
  console.log(data.items);
}
```

### 6.2 ใช้ `fetch` ดูเรือทีละลำ

```js
async function loadYachtDetail(id) {
  const response = await fetch(`http://localhost:3000/api/yachts/${id}`);

  if (!response.ok) {
    throw new Error("โหลดข้อมูลเรือไม่สำเร็จ");
  }

  const yacht = await response.json();
  console.log(yacht);
}
```

### 6.3 ส่งฟอร์มสอบถาม

```js
async function submitInquiry(formData) {
  const response = await fetch("http://localhost:3000/api/inquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "ส่งข้อมูลไม่สำเร็จ");
  }

  return result;
}
```

ตัวอย่าง `formData`:

```js
{
  name: "Somchai",
  email: "somchai@example.com",
  yachtId: "koru",
  message: "สนใจเรือลำนี้"
}
```

## 7. ตัวอย่าง flow สำหรับหน้าเว็บ

### หน้า list

1. เรียก `GET /api/yachts`
2. นำ `items` มา render เป็นการ์ด
3. ใช้ `id` เป็น link ไปหน้ารายละเอียด

### หน้ารายละเอียด

1. ดึง `id` จาก URL
2. เรียก `GET /api/yachts/:id`
3. แสดงข้อมูลเรือทั้งหมด

### หน้าฟอร์มติดต่อ

1. ผู้ใช้เลือกเรือจากหน้ารายละเอียดหรือ dropdown
2. ส่ง `yachtId` กลับมาใน `POST /api/inquiries`
3. แสดงข้อความสำเร็จเมื่อบันทึกได้

## 8. ข้อควรระวัง

- อย่าลืมส่ง `Content-Type: application/json` ตอน `POST`
- ถ้า front-end คนละโดเมนกับ back-end ตอนนี้เรียกได้เพราะเปิด CORS ไว้แล้ว
- ข้อมูล inquiry ไม่ถาวร เพราะยังไม่ใช้ฐานข้อมูล
- ถ้าเรียก `id` ผิด จะได้ status `404`

## 9. ค่าที่ front-end ควรคาดหวัง

### สถานะที่อาจเจอ

- `200` สำเร็จ
- `201` สำเร็จตอนสร้าง inquiry
- `400` ส่งข้อมูลไม่ครบหรือ `yachtId` ไม่ถูกต้อง
- `404` ไม่พบเรือ
- `500` error ฝั่ง server ที่ไม่คาดคิด

## 10. แนะนำการใช้งานในทีม

- ให้เก็บ base URL ของ API ไว้ในไฟล์ config เดียว
- ใช้ `id` เป็น key หลักเวลาเปิดหน้ารายละเอียด
- เวลาแสดงราคา ให้ใช้ `price.label` เพราะอ่านง่ายกว่า `price.amount`
- ถ้าต้องการภาษาไทยในหน้าเว็บ ให้ map ค่าต่าง ๆ จาก API ไปแสดงเองฝั่ง front-end

## 11. Checklist ก่อนส่งงาน

- [ ] เรียก `GET /api/yachts` ได้
- [ ] เปิดรายละเอียดเรือด้วย `id` ได้
- [ ] ฟอร์มติดต่อส่ง `POST /api/inquiries` ได้
- [ ] จัดการ error message ได้
- [ ] หน้าเว็บแสดงผลได้ทั้งมือถือและ desktop
