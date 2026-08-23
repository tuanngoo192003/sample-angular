# sample-landing-page

## Giới thiệu

Đây là project **sample** dùng để học và làm quen trước với tech-stack sẽ được sử dụng cho dự án chính thức sau này. Mục tiêu là thực hành cấu trúc thư mục, luồng xử lý (flow) từ frontend xuống database, và convention của tech-stack trước khi bắt tay vào dự án thật.

## Tech Stack

### Frontend
- HTML / CSS / TypeScript
- Framework: **Angular**

### Backend
- Ngôn ngữ: **Java**
- Framework: **Spring Boot**
- SQL Mapper: **MyBatis**
- Database: **PL/SQL (Oracle)**

## Cấu trúc thư mục

### Backend

```
backend
└─ root
   └─ src
      └─ main
         ├─ db
         │  ├─ const/
         │  ├─ insert/
         │  ├─ plsql/
         │  ├─ table/
         │  └─ plsql/
         └─ java
            ├─ jp
            │  └─ co
            │     └─ muratec
            │        ├─ <機能ID>/
            │        │  ├─ api/          # REST controller
            │        │  ├─ domain/       # Entity / model
            │        │  ├─ mapper/       # MyBatis mapper interface + XML
            │        │  └─ service/      # Business logic
            │        └─ mybatis
            │           └─ type/         # MyBatis custom type handler
```

Ghi chú: mỗi chức năng (feature) trong backend được tổ chức theo package riêng đặt tên là `<機能ID>` (mã chức năng), bên trong chia thành 4 tầng con: `api`, `domain`, `mapper`, `service`.

### Frontend

```
frontend
└─ src
   └─ root
      └─ app
         └─ module
            └─ <機能ID>.module
               ├─ data/                  # <機能ID>.data.ts (model/DTO)
               ├─ service/               # <機能ID>.service.ts (gọi API)
               ├─ viewer/                # component hiển thị (html/ts/css)
               └─ <機能ID>.module.ts      # khai báo module Angular
```

Ghi chú: mỗi chức năng trên frontend cũng được tổ chức theo module riêng đặt tên `<機能ID>.module`, bên trong chia thành `data`, `service`, `viewer` và file module chính `<機能ID>.module.ts`.

## Flow xử lý (Frontend → Backend → Database)

```
html (view)
  → ts (component)
  → ts (service)
  → java (controller)
  → java (service)
  → java (mapper)
  → PL/SQL
```

Mỗi chức năng đi xuyên suốt các tầng trên, tương ứng 1-1 giữa `<機能ID>.module` phía frontend và package `<機能ID>` phía backend.

## UI / CSS

Giao diện tham khảo theo mẫu landing page dạng SaaS/project-management (ví dụ style "whitepace"):
- Hero section nền tối (navy/dark blue) với illustration flat-design, tiêu đề lớn + mô tả ngắn + CTA button.
- Các section tiếp theo nền trắng, xen kẽ hình minh họa (illustration) bên cạnh nội dung text.
- Có section "Choose Your Plan" dạng pricing card.
- Có section hiển thị sponsors/logo đối tác.
- Có section testimonial (đánh giá khách hàng) dạng quote card.
- Bo góc mềm mại, màu sắc chủ đạo: xanh navy, xanh dương, vàng cam làm điểm nhấn cho button/CTA.
- Layout responsive, illustration theo phong cách flat/vector.

## Lưu ý khi làm việc trong project này

- Đây là project học tập/sample, ưu tiên code rõ ràng, đúng convention của tech-stack (Angular, Spring Boot, MyBatis, PL/SQL) hơn là tối ưu phức tạp.
- Khi tạo chức năng mới, tuân theo cấu trúc thư mục theo `<機能ID>` như mô tả ở trên, đảm bảo đi đúng flow từ frontend đến database.
