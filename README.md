
# Product Review Analyzer 🤖

Aplikasi *full-stack* berbasis AI untuk menganalisis ulasan produk secara otomatis. Aplikasi ini dapat menentukan sentimen (**Positif**, **Netral**, **Negatif**) dan merangkum poin-poin penting (*key points*) dari teks ulasan yang dimasukkan pengguna.

---

## 👤 Identitas Pengembang

**Tugas Individu – Pemrograman Web Lanjut**

* **Nama:** Garis Rayya Rabbani
* **NIM:** 123140018
* **Kelas:** RA

---

## 🚀 Fitur Utama

1. **Sentiment Analysis**
   Mengklasifikasikan ulasan menjadi *Positive*, *Neutral*, atau *Negative* menggunakan model Deep Learning dari HuggingFace.

2. **Key Points Extraction**
   Mengekstrak poin-poin inti dari ulasan panjang menggunakan **Google Gemini AI**.

3. **Riwayat Analisis**
   Menyimpan setiap hasil analisis ke dalam database **PostgreSQL** untuk dilihat kembali.

4. **Modern UI**
   Antarmuka yang dibangun dengan **React (Vite)**, cepat dan responsif.

---

## 🛠️ Teknologi yang Digunakan

### **Frontend**

* React + Vite
* Axios
* CSS (Custom theme: *Classic Cream & Chocolate*)

### **Backend**

* Flask
* SQLAlchemy
* HuggingFace Transformers (Sentiment)
* Google Generative AI (Gemini)

### **Database**

* PostgreSQL

---

## ⚙️ Cara Menjalankan Aplikasi

### **1. Persiapan Database**

Pastikan PostgreSQL sudah terinstall.
Buat database baru:

```sql
CREATE DATABASE product_reviews;
```

> Tabel akan dibuat otomatis oleh Flask saat backend dijalankan.

---

### **2. Setup Backend (Server)**

Masuk ke folder backend:

```bash
cd backend
```

Buat virtual environment:

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Buat file **.env** di folder `backend`:

```
DATABASE_URL=postgresql://postgres:PASSWORD_DB_KAMU@localhost:5432/product_reviews
GEMINI_API_KEY=MASUKKAN_API_KEY_GEMINI_KAMU
```

Jalankan server:

```bash
python app.py
```

Backend berjalan di:

👉 **[http://localhost:8080](http://localhost:8080)**

---

### **3. Setup Frontend (Client)**

Masuk ke folder frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm run dev
```

Buka browser ke URL yang muncul (biasanya):

👉 **[http://localhost:5173](http://localhost:5173)**

---

## 📡 Dokumentasi API

### **1. Analyze Review**

Menganalisis sentimen + key points.

**Endpoint:** `/api/analyze-review`
**Method:** POST
**Body:**

```json
{
  "product_name": "iPhone 15 Pro",
  "review_text": "Hapenya bagus banget, kameranya jernih tapi baterainya agak boros."
}
```

---

### **2. Get All Reviews**

Mengambil semua riwayat ulasan.

**Endpoint:** `/api/reviews`
**Method:** GET

---

### **3. Health Check**

**Endpoint:** `/api/health`
**Method:** GET

---

## ⚠️ Troubleshooting

### **1. Error Database**

* Pastikan PostgreSQL berjalan
* Periksa username/password di `.env`

### **2. Error Gemini**

* API key tidak valid atau kuota habis
* Jika error 429 → tunggu beberapa detik atau ganti API Key

### **3. Error Frontend**

* Pastikan `npm install` berhasil
* Jalankan `npm run dev` tanpa error

---

## © 2025 — Garis Rayya Rabbani

