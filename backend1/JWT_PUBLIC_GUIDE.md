## 🔐 JWT & PUBLIC ENDPOINT GUIDE

### SKENARIO 1: PUBLIC (Tidak perlu JWT)

Di **SecurityConfig.java**, gunakan:

```java
.requestMatchers("/api/login", "/api/register", "/api/organizations/**").permitAll()
.anyRequest().authenticated()
```

**Hasil:**

- ✅ `/api/organizations/recommend` → Bisa diakses TANPA token
- ✅ `/api/organizations` → Bisa diakses TANPA token
- ❌ Endpoint lain → BUTUH token

**Testing di Postman:**

```
POST http://localhost:5001/api/organizations/recommend
Body: {"interest": "teknologi"}
Authorization: (KOSONG)
Result: ✅ 200 OK
```

---

### SKENARIO 2: PROTECTED (Pakai JWT Token)

Di **SecurityConfig.java**, gunakan:

```java
.requestMatchers("/api/login", "/api/register").permitAll()
.anyRequest().authenticated()
```

**Hasil:**

- ✅ `/api/login` → Bisa TANPA token
- ✅ `/api/register` → Bisa TANPA token
- ❌ `/api/organizations/recommend` → BUTUH token
- ❌ Endpoint lain → BUTUH token

**Testing di Postman:**

```
Step 1: LOGIN untuk dapatkan token
POST http://localhost:5001/api/login
Body: {"username": "testuser", "password": "password123"}
Result:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "role": "user",
  "status": "SUCCESS"
}

Step 2: COPY token, gunakan untuk recommend
POST http://localhost:5001/api/organizations/recommend
Headers: Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Body: {"interest": "teknologi"}
Result: ✅ 200 OK
```

---

### 🎯 QUICK REFERENCE

| Kebutuhan         | SecurityConfig               | Keamanan  | Use Case                 |
| ----------------- | ---------------------------- | --------- | ------------------------ |
| **PUBLIC API**    | `permitAll()` untuk endpoint | ⚠️ Rendah | Mobile app, public API   |
| **PROTECTED API** | `authenticated()` semua      | ✅ Tinggi | Internal app, user login |

---

### ⚡ CARA MENGUBAH CEPAT

**1. Edit file:** `src/main/java/com/weborg/backend/config/SecurityConfig.java`

**2. Cari baris ini:**

```java
.requestMatchers("/api/login", "/api/register", "/api/organizations/**").permitAll()
```

**3. Ubah sesuai kebutuhan:**

**UNTUK PUBLIC:**

```java
.requestMatchers("/api/login", "/api/register", "/api/organizations/**").permitAll()
.anyRequest().authenticated()
```

**UNTUK PROTECTED:**

```java
.requestMatchers("/api/login", "/api/register").permitAll()
.anyRequest().authenticated()
```

**4. Rebuild:**

```bash
mvn clean package
mvn spring-boot:run
```

---

### 📝 CONTOH KOMBINASI

Kalau mau:

- ✅ `/api/organizations` (GET semua) → PUBLIC
- ✅ `/api/organizations/recommend` → PUBLIC
- ❌ `/api/organizations` (POST create) → PROTECTED
- ❌ `/api/organizations/{id}` (PUT/DELETE) → PROTECTED

Gunakan:

```java
.requestMatchers("GET", "/api/organizations/**").permitAll()
.requestMatchers("/api/login", "/api/register").permitAll()
.anyRequest().authenticated()
```

---

### 🔑 GENERATE JWT TOKEN

**Jika PROTECTED, harus login dulu:**

```bash
curl -X POST http://localhost:5001/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser", "password":"password123"}'
```

Response:

```json
{
  "status": "SUCCESS",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "user",
  "username": "testuser"
}
```

**Copy token, gunakan di header:**

```bash
curl -X POST http://localhost:5001/api/organizations/recommend \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{"interest":"teknologi"}'
```

---

### ✅ CHECKLIST

- [ ] Edit SecurityConfig.java
- [ ] Pilih PUBLIC atau PROTECTED
- [ ] Rebuild project
- [ ] Test di Postman
- [ ] Verifikasi response 200 OK

Sudah jelas? Apa Anda mau PUBLIC atau PROTECTED untuk `/api/organizations/recommend`? 🚀
