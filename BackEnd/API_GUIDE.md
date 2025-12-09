# 🏫 Edutown Management System API

Backend API for managing educational centers, including classes, teachers, students, attendance, and billing.

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18
- PostgreSQL >= 16
- Docker (optional)

### Installation

```bash
# Install dependencies
npm install

# Setup database
docker run -d \
  --name edutown_db \
  -e POSTGRES_USER=edutown_user \
  -e POSTGRES_PASSWORD=2709 \
  -e POSTGRES_DB=edutown \
  -p 5432:5432 \
  postgres:16

# Run migrations
npx prisma migrate dev

# Start server
npm run dev
```

Server will run on: **http://localhost:3001**

## 📚 API Documentation

Swagger UI: **http://localhost:3001/api-docs**

## 🎯 API Endpoints

### 👨‍🏫 Teachers

- `POST /api/teachers` - Create teacher
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### 👨‍🎓 Students

- `POST /api/students` - Create student
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### 📖 Classes

- `POST /api/classes` - Create class
- `GET /api/classes` - Get all classes
- `GET /api/classes/:id` - Get class by ID
- `PUT /api/classes/:id` - Update class
- `DELETE /api/classes/:id` - Delete class
- `POST /api/classes/:id/enroll` - Enroll student
- `DELETE /api/classes/:id/students/:studentId` - Unenroll student

### 📅 Sessions

- `POST /api/sessions` - Create session
- `GET /api/sessions?classId=1` - Get all sessions (optional: filter by class)
- `GET /api/sessions/:id` - Get session by ID
- `DELETE /api/sessions/:id` - Delete session
- `POST /api/sessions/:id/attendance` - Mark attendance for one student
- `POST /api/sessions/:id/attendance/bulk` - Mark attendance for multiple students
- `GET /api/sessions/:id/attendance` - Get all attendances for a session

### 💰 Billing (Tính tiền)

- `GET /api/billing/monthly?year=2025&month=12` - Get monthly billing for entire center
- `GET /api/billing/students/:studentId?year=2025&month=12` - Get student billing
- `GET /api/billing/teachers/:teacherId?year=2025&month=12` - Get teacher salary

## 📝 Example Usage

### 1. Create a Teacher

```bash
curl -X POST http://localhost:3001/api/teachers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nguyễn Văn A",
    "email": "nguyenvana@edutown.vn",
    "phone": "0901234567",
    "subject": "Toán",
    "experience": 5,
    "ratePerStudentSession": 50000
  }'
```

### 2. Create a Student

```bash
curl -X POST http://localhost:3001/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Trần Thị B",
    "parentPhone": "0912345678",
    "parentName": "Trần Văn C",
    "grade": "Lớp 10",
    "dateOfBirth": "2010-05-15"
  }'
```

### 3. Create a Class

```bash
curl -X POST http://localhost:3001/api/classes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Toán 10A",
    "description": "Lớp Toán nâng cao",
    "teacherId": 1,
    "subject": "Toán",
    "schedule": "Thứ 2, 4, 6 - 18:00-20:00",
    "maxStudents": 20,
    "defaultStudentFeePerSession": 100000
  }'
```

### 4. Enroll Student to Class

```bash
curl -X POST http://localhost:3001/api/classes/1/enroll \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": 1,
    "studentFeePerSession": 100000
  }'
```

### 5. Create a Session

```bash
curl -X POST http://localhost:3001/api/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "classId": 1,
    "taughtAt": "2025-12-09T18:00:00Z",
    "durationHour": 2
  }'
```

### 6. Mark Attendance (Bulk)

```bash
curl -X POST http://localhost:3001/api/sessions/1/attendance/bulk \
  -H "Content-Type: application/json" \
  -d '{
    "attendances": [
      { "studentId": 1, "flag": "PRESENT" },
      { "studentId": 2, "flag": "PRESENT" },
      { "studentId": 3, "flag": "ABSENT" }
    ]
  }'
```

### 7. Calculate Student Fee (Monthly)

```bash
curl "http://localhost:3001/api/billing/students/1?year=2025&month=12"
```

Response:

```json
{
  "success": true,
  "data": {
    "studentId": 1,
    "month": "12/2025",
    "classes": [
      {
        "studentId": 1,
        "studentName": "Trần Thị B",
        "classId": 1,
        "className": "Toán 10A",
        "totalSessions": 12,
        "attendedSessions": 10,
        "feePerSession": 100000,
        "totalFee": 1000000
      }
    ],
    "totalFee": 1000000
  }
}
```

### 8. Calculate Teacher Salary (Monthly)

```bash
curl "http://localhost:3001/api/billing/teachers/1?year=2025&month=12"
```

Response:

```json
{
  "success": true,
  "data": {
    "teacherId": 1,
    "month": "12/2025",
    "classes": [
      {
        "teacherId": 1,
        "teacherName": "Nguyễn Văn A",
        "classId": 1,
        "className": "Toán 10A",
        "totalSessions": 12,
        "totalStudentsAttended": 120,
        "ratePerStudentSession": 50000,
        "totalSalary": 6000000
      }
    ],
    "totalSalary": 6000000
  }
}
```

## 🏗️ Architecture

```
src/
├── dtos/              # Data Transfer Objects & Validation
├── errors/            # Custom Error Classes
├── repositories/      # Database Access Layer
├── services/          # Business Logic Layer
├── controllers/       # HTTP Request Handlers
├── routes/            # API Routes
├── middlewares/       # Express Middlewares
└── config/            # Configuration Files
```

## 💡 Business Logic

### Student Fee Calculation

- Học phí = Số buổi học sinh **có mặt** (PRESENT) × Học phí/buổi
- Học phí/buổi có thể tùy chỉnh cho từng học sinh (enrollment.studentFeePerSession)
- Nếu không có thì lấy mặc định từ class (class.defaultStudentFeePerSession)

### Teacher Salary Calculation

- Lương = Σ(Số học sinh có mặt mỗi buổi) × Lương/học sinh/buổi
- Ví dụ:
  - Buổi 1: 10 học sinh → 10 × 50,000 = 500,000
  - Buổi 2: 12 học sinh → 12 × 50,000 = 600,000
  - **Tổng**: 1,100,000 VNĐ

## 🛠️ Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Joi
- **Documentation**: Swagger

## 📦 Database Tools

- **Prisma Studio**: `npx prisma studio` (http://localhost:5555)
- **Migrations**: `npx prisma migrate dev`
- **Generate Client**: `npx prisma generate`

## 🎨 Frontend Integration

Bạn có thể tích hợp với frontend frameworks:

- React
- Vue.js
- Next.js
- Angular

API đã sẵn sàng với CORS enabled và response format nhất quán:

```typescript
// Success Response
{
  "success": true,
  "data": {...}
}

// Error Response
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

## 🐛 Debugging

Check server logs:

```bash
npm run dev
```

Database issues:

```bash
# Reset database
npx prisma migrate reset

# View database
npx prisma studio
```

## 📞 Contact

For questions or support, please contact the development team.
