# sample-landing-page

Sample project de hoc tech-stack: **Angular** (frontend) + **Java Spring Boot / MyBatis** (backend) + **Oracle PL/SQL** (database).

Gom 2 man hinh:
1. **Trang chu (`/`)** - landing page tinh, style theo mau UI da cung cap.
2. **Message Board (`/message-board`)** - man hinh demo, di xuyen suot toan bo flow:
   `html -> ts(component) -> ts(service) -> java(controller) -> java(service) -> java(mapper) -> PL/SQL`

Xem chi tiet cau truc thu muc / tech-stack / flow trong [.claude/CLAUDE.md](.claude/CLAUDE.md).

---

## Yeu cau cai dat truoc (Prerequisites)

Can cai san 4 thu sau tren may:

| Cong cu | Phien ban goi y | Kiem tra da cai chua |
|---|---|---|
| [Node.js](https://nodejs.org/) (kem npm) | LTS moi nhat, toi thieu Node 20 | `node -v` va `npm -v` |
| [JDK](https://adoptium.net/) | Java 17 | `java -version` |
| [Maven](https://maven.apache.org/) | 3.9+ | `mvn -v` |
| [Docker](https://www.docker.com/) (kem Docker Compose) | ban moi nhat | `docker -v` va `docker compose version` |

Neu thieu lenh nao thi cai dat cong cu tuong ung roi mo lai terminal (hoac lam theo huong dan "Cach thu cong (khong dung Docker)" o Buoc 1 neu khong muon cai Docker).

---

## Cac buoc chay project

Chay theo dung thu tu ben duoi: **Database -> Backend -> Frontend**.

### Buoc 1: Chay Database (Oracle) bang Docker

Tai thu muc goc project, chay:

```bash
docker compose up -d
```

Lenh nay se tu dong:
- Tai image `gvenzl/oracle-xe:21-slim` (ban Oracle XE dong goi san, khong can tai khoan Oracle).
- Tao san user `sample_user` / `sample_pass` (da khop voi cau hinh trong `backend/root/src/main/resources/application.yml`, khong can sua gi them).
- Tu chay cac script trong `backend/root/src/main/db/` de tao bang, sequence, package PL/SQL va du lieu mau.

Lan dau chay se mat khoang **2-5 phut** de Oracle khoi tao xong (nhung lan sau se nhanh hon nhieu vi du lieu duoc luu trong Docker volume). Theo doi tien trinh bang:

```bash
docker compose logs -f oracle-db
```

Doi den khi thay 2 dong nay xuat hien thi moi qua Buoc 2:

```
DATABASE IS READY TO USE!
M001 DB objects initialized successfully.
```

Nhan `Ctrl + C` de thoat xem log (khong lam tat container).

Kiem tra container dang chay:

```bash
docker compose ps
```

> Neu khong muon dung Docker, xem muc "Cach thu cong (khong dung Docker)" o cuoi file.

### Buoc 2: Chay Backend (Spring Boot)

Mo mot terminal moi (giu terminal Docker o Buoc 1 chay ngam):

```bash
cd backend/root
mvn spring-boot:run
```

Doi den khi thay dong `Started Application in ... seconds` la backend da chay xong tai `http://localhost:8080`.

Kiem tra nhanh bang trinh duyet hoac curl:

```bash
curl http://localhost:8080/api/m001/messages
```

Neu tra ve JSON danh sach message (khong bao loi ket noi DB) tuc la Buoc 1 + 2 da dung.

### Buoc 3: Chay Frontend (Angular)

Mo mot terminal moi khac (giu 2 terminal truoc do chay ngam):

```bash
cd frontend
npm install
npm start
```

Lan dau `npm install` co the mat vai phut. Sau khi thay dong bao `Local: http://localhost:4200/` (hoac tuong tu), mo trinh duyet vao:

```
http://localhost:4200
```

### Buoc 4: Kiem tra ket qua

- Trang chu hien landing page, bam nut **"Thu Demo Message Board"** de sang man hinh demo.
- Tai man hinh **Message Board**: nhap ten + noi dung, bam **"Gui message"** -> message moi phai xuat hien ngay trong danh sach ben duoi (du lieu nay di qua toan bo backend xuong toi Oracle PL/SQL roi doc lai).
- Neu thay loi "Khong the tai danh sach..." o man hinh nay, kiem tra lai Buoc 1 va Buoc 2 da chay dung chua (xem phan Xu ly loi thuong gap ben duoi).

---

## Dung project

Tai moi terminal dang chay, nhan `Ctrl + C` de dung frontend/backend. Voi database:

```bash
docker compose down
```

Lenh tren chi dung container, **khong** xoa du lieu (Docker volume van con). Lan `docker compose up -d` sau se khoi dong lai voi du lieu cu, khong chay lai script init.

Neu muon xoa sach du lieu va khoi tao lai tu dau:

```bash
docker compose down -v
docker compose up -d
```

---

## Xu ly loi thuong gap

**`docker compose up -d` bao loi port 1521 / 8080 / 4200 da duoc su dung**
Co ung dung/service khac dang chiem cong do (vi du Oracle/MySQL khac dang chay). Tat ung dung do di, hoac doi port trong `docker-compose.yml` (`ports:`), `application.yml` (`server.port`) hoac dung `ng serve --port <port_khac>`.

**Backend bao loi ket noi database (vi du `IO Error`, `Listener refused connection`, `ORA-...`)**
Database chua khoi dong xong (Buoc 1 chua thay dong `DATABASE IS READY TO USE!`), hoac container chua chay (`docker compose ps` de kiem tra). Doi Docker khoi dong xong roi chay lai backend.

**`npm install` bao loi `ERESOLVE could not resolve` (xung dot peer dependency)**
Thuong do phien ban Angular CLI (`@angular/cli`) tren may ban khac voi phien ban khai bao trong `frontend/package.json`. Doc ky thong bao loi npm in ra (no ghi ro package/version nao dang xung dot) va sua lai version tuong ung trong `package.json`, roi `rm -rf node_modules package-lock.json && npm install` lai.

**`ng serve` bao loi "Cannot find native binding"**
Day la loi cai dat cua npm voi optional dependencies (native binary theo he dieu hanh bi thieu). Xoa sach roi cai lai:
```bash
rm -rf node_modules package-lock.json
npm install
```

**Frontend goi API bi loi CORS**
Chi xay ra neu chay frontend o port khac 4200 hoac backend o port khac 8080. Mac dinh da cau hinh san CORS cho phep `http://localhost:4200` trong `backend/root/src/main/java/jp/co/muratec/config/WebConfig.java` va proxy san `/api -> http://localhost:8080` trong `frontend/proxy.conf.json`.

---

## Cach thu cong (khong dung Docker)

Neu da co san Oracle DB rieng (vi du XE/XEPDB1) va khong muon dung Docker:

1. Ket noi vao Oracle, chay lan luot cac script sau theo **dung thu tu** (co phu thuoc lan nhau):
   ```
   backend/root/src/main/db/table/M001_MESSAGE.sql
   backend/root/src/main/db/plsql/M001_SEQ.sql
   backend/root/src/main/db/const/M001_CONST.sql
   backend/root/src/main/db/plsql/M001_MESSAGE_PKG.sql
   backend/root/src/main/db/insert/M001_MESSAGE_DATA.sql
   ```
2. Sua `spring.datasource` trong `backend/root/src/main/resources/application.yml` cho khop url/username/password/schema Oracle cua ban.
3. Lam tiep tu Buoc 2 (Backend) o phan tren.

---

## Cau truc

Feature ID dang dung trong sample: **M001** (Message Board) - package/module tuong ung ca hai phia frontend (`m001.module`) va backend (`jp.co.muratec.m001`), dung chuan cau truc mo ta trong [.claude/CLAUDE.md](.claude/CLAUDE.md).
