# Tugas 9 — API Todo (NestJS + MySQL/XAMPP + TypeORM)

Implementasi lengkap sesuai spesifikasi **Modul Praktikum 9**.

## Struktur Proyek
```
src/
├── todos/
│   ├── dto/
│   │   ├── create-todo.dto.ts
│   │   └── update-todo.dto.ts
│   ├── entities/
│   │   └── todo.entity.ts
│   ├── todos.controller.ts
│   ├── todos.service.ts
│   └── todos.module.ts
├── app.module.ts
└── main.ts
.env.example
package.json
```

## Cara Menjalankan

1. **Jalankan XAMPP** → start service MySQL.
2. Buka `http://localhost/phpmyadmin` → buat database baru bernama **`todo_db`**.
3. Salin `.env.example` menjadi `.env` (sudah sesuai default XAMPP: user `root`, password kosong).
4. Install dependencies:
   ```bash
   npm install
   ```
5. Jalankan server:
   ```bash
   npm run start:dev
   ```
6. Cek console: harus muncul query `CREATE TABLE todo (...)` (dari `synchronize: true`) dan `Application running on: http://localhost:3000`.

## Endpoint API

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/v1/todos` | Tambah todo baru (validasi DTO) |
| GET | `/api/v1/todos` | Semua todo |
| GET | `/api/v1/todos?completed=true` | Filter todo selesai |
| GET | `/api/v1/todos?completed=false` | Filter todo belum selesai |
| GET | `/api/v1/todos/:id` | Detail todo by ID |
| PUT | `/api/v1/todos/:id` | Update todo |
| DELETE | `/api/v1/todos/:id` | Hapus todo |

## Skenario Pengujian Postman (sesuai rubrik penilaian)

### 1. POST /api/v1/todos — Valid
```json
{
  "title": "Belajar NestJS",
  "description": "Menyelesaikan modul praktikum 9",
  "priority": "high",
  "dueDate": "2026-07-20"
}
```
Ekspektasi: **201 Created**, data todo dikembalikan lengkap dengan `id`, `completed: false`, `createdAt`, `updatedAt`.

### 2. POST /api/v1/todos — Invalid (validasi gagal)
```json
{
  "title": "",
  "priority": "urgent"
}
```
Ekspektasi: **400 Bad Request** — error dari `class-validator`:
- `title` kosong → "Title is required"
- `priority` tidak sesuai `IsIn` → "Priority must be one of: low, medium, high"

### 3. GET /api/v1/todos
Ekspektasi: **200 OK**, list semua todo.

### 4. GET /api/v1/todos?completed=true
Ekspektasi: **200 OK**, hanya todo dengan `completed: true`.

### 5. GET /api/v1/todos/:id — Berhasil
`GET /api/v1/todos/1` → **200 OK**, detail todo.

### 6. GET /api/v1/todos/:id — Not Found
`GET /api/v1/todos/999` → **404 Not Found** — `"Todo with ID 999 not found"`.

### 7. PUT /api/v1/todos/:id — Update valid
```json
{
  "completed": true,
  "priority": "medium"
}
```
Ekspektasi: **200 OK**, data todo setelah update.

### 8. DELETE /api/v1/todos/:id
Ekspektasi: **200 OK** — `{ "message": "Todo with ID 1 successfully deleted" }`.

## Penjelasan Kode (untuk bagian "Penjelasan Kode" di laporan)

**Entity & TypeORM**: `Todo` di-decorate dengan `@Entity()` sehingga TypeORM memetakannya menjadi tabel `todo` di MySQL. Setiap properti diberi decorator kolom (`@PrimaryGeneratedColumn`, `@Column`, dst) yang menentukan tipe data, constraint (`length`, `default`, `enum`), dan nullability. Dengan `synchronize: true`, TypeORM otomatis membuat/menyesuaikan skema tabel dari definisi entity ini setiap kali aplikasi start — cocok untuk development, tapi sebaiknya dimatikan di production dan diganti migration.

**Service & Repository Pattern**: `TodosService` menerima `Repository<Todo>` lewat dependency injection (`@InjectRepository(Todo)`). Repository menyediakan method siap pakai (`find`, `findOneBy`, `create`, `save`, `update`, `delete`) sehingga service tidak perlu menulis query SQL manual. Controller hanya memanggil method service (`create`, `findAll`, `findOne`, `update`, `delete`), menjaga pemisahan tanggung jawab: Controller menangani HTTP request/response, Service menangani business logic, Repository menangani akses data.

## Checklist Laporan PDF (sesuai ketentuan modul)

Nama file: `Laporan_Praktikum9_NIM_Nama.pdf`

1. **Halaman Judul** — Nama, NIM, Kelas, Judul Tugas.
2. **Hasil dan Pembahasan**:
   - [ ] Screenshot XAMPP Control Panel (MySQL running)
   - [ ] Screenshot database `todo_db` di phpMyAdmin
   - [ ] Screenshot POST /todos (valid & invalid)
   - [ ] Screenshot GET /todos (dengan & tanpa filter `completed`)
   - [ ] Screenshot GET /todos/:id (berhasil & not found)
   - [ ] Screenshot PUT /todos/:id
   - [ ] Screenshot DELETE /todos/:id
   - [ ] Screenshot error response ValidationPipe
   - [ ] Penjelasan cara kerja Entity & TypeORM
   - [ ] Penjelasan Service & Repository pattern
3. **Kesimpulan** — minimal 3 poin.
4. **Lampiran** — Link GitHub repository (public).

Upload ke `waskita.amikom.ac.id` paling lambat 1 minggu setelah praktikum.
