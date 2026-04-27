const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// =======================
// CONFIG
// =======================
const SECRET_KEY = "secret123";

// =======================
// CONNECT MYSQL
// =======================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "weborg"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("MySQL connected");
});

// =======================
// MIDDLEWARE AUTH
// =======================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: "Token tidak ada" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Token tidak valid" });
  }
};

// =======================
// LOGIN
// =======================
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Input tidak lengkap" });
  }

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(401).json({ message: "Login gagal" });
      }

      const user = result[0];

      const token = jwt.sign(
        { id: user.id, username: user.username },
        SECRET_KEY,
        { expiresIn: "1h" }
      );

      res.json({ token });
    }
  );
});

// =======================
// HELPER DESCRIPTION
// =======================
const formatDescription = (desc) => {
  if (!desc) return [];
  return Array.isArray(desc) ? desc : [desc];
};

// =======================
// GET ALL
// =======================
app.get("/organizations", (req, res) => {
  const sql = `
    SELECT o.*, p.jabatan, p.nama, p.foto
    FROM organizations o
    LEFT JOIN pengurus p ON o.id = p.org_id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    const grouped = {};

    result.forEach(row => {
      if (!grouped[row.id]) {
        grouped[row.id] = {
          id: row.id,
          name: row.nama_organisasi,
          image: row.foto_organisasi,
          description: formatDescription(row.deskripsi), // ✅ FIX
          pengurus: {
            ketua: null,
            wakil: null,
            sekretaris: null,
            bendahara: null,
            advisor: []
          }
        };
      }

      if (row.jabatan) {
        if (row.jabatan === "advisor") {
          grouped[row.id].pengurus.advisor.push({
            nama: row.nama,
            image: row.foto
          });
        } else {
          grouped[row.id].pengurus[row.jabatan] = {
            nama: row.nama,
            image: row.foto
          };
        }
      }
    });

    res.json(Object.values(grouped));
  });
});

// =======================
// GET BY ID
// =======================
app.get("/organizations/:id", (req, res) => {
  const sql = `
    SELECT o.*, p.jabatan, p.nama, p.foto
    FROM organizations o
    LEFT JOIN pengurus p ON o.id = p.org_id
    WHERE o.id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) return res.json(null);

    const org = {
      id: result[0].id,
      name: result[0].nama_organisasi,
      image: result[0].foto_organisasi,
      description: formatDescription(result[0].deskripsi), // ✅ FIX
      pengurus: {
        ketua: null,
        wakil: null,
        sekretaris: null,
        bendahara: null,
        advisor: []
      }
    };

    result.forEach(row => {
      if (!row.jabatan) return;

      if (row.jabatan === "advisor") {
        org.pengurus.advisor.push({
          nama: row.nama,
          image: row.foto
        });
      } else {
        org.pengurus[row.jabatan] = {
          nama: row.nama,
          image: row.foto
        };
      }
    });

    res.json(org);
  });
});

// =======================
// CREATE
// =======================
app.post("/organizations", verifyToken, (req, res) => {
  const { name, image, description, pengurus } = req.body;

  const desc = Array.isArray(description)
    ? description[0]
    : description;

  db.query(
    "INSERT INTO organizations (nama_organisasi, foto_organisasi, deskripsi) VALUES (?, ?, ?)",
    [name, image, desc],
    (err, result) => {
      if (err) return res.status(500).json(err);

      const orgId = result.insertId;
      const dataPengurus = [];

      ["ketua", "wakil", "sekretaris", "bendahara"].forEach(role => {
        if (pengurus?.[role]?.nama) {
          dataPengurus.push([
            orgId,
            role,
            pengurus[role].nama,
            pengurus[role].image
          ]);
        }
      });

      pengurus?.advisor?.forEach(a => {
        if (a.nama) {
          dataPengurus.push([orgId, "advisor", a.nama, a.image]);
        }
      });

      if (dataPengurus.length > 0) {
        db.query(
          "INSERT INTO pengurus (org_id, jabatan, nama, foto) VALUES ?",
          [dataPengurus]
        );
      }

      res.json({ message: "Created" });
    }
  );
});

// =======================
// UPDATE
// =======================
app.put("/organizations/:id", verifyToken, (req, res) => {
  const { name, image, description, pengurus } = req.body;
  const id = req.params.id;

  const desc = Array.isArray(description)
    ? description[0]
    : description;

  db.query(
    "UPDATE organizations SET nama_organisasi=?, foto_organisasi=?, deskripsi=? WHERE id=?",
    [name, image, desc, id],
    (err) => {
      if (err) return res.status(500).json(err);

      db.query("DELETE FROM pengurus WHERE org_id=?", [id]);

      const dataPengurus = [];

      ["ketua", "wakil", "sekretaris", "bendahara"].forEach(role => {
        if (pengurus?.[role]?.nama) {
          dataPengurus.push([
            id,
            role,
            pengurus[role].nama,
            pengurus[role].image
          ]);
        }
      });

      pengurus?.advisor?.forEach(a => {
        if (a.nama) {
          dataPengurus.push([id, "advisor", a.nama, a.image]);
        }
      });

      if (dataPengurus.length > 0) {
        db.query(
          "INSERT INTO pengurus (org_id, jabatan, nama, foto) VALUES ?",
          [dataPengurus]
        );
      }

      res.json({ message: "Updated" });
    }
  );
});

// =======================
// DELETE
// =======================
app.delete("/organizations/:id", verifyToken, (req, res) => {
  db.query(
    "DELETE FROM organizations WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted" });
    }
  );
});

// =======================
// CHATBOT AI (DATABASE BASED)
// =======================
app.post("/chatbot", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.json({ reply: "Pesan kosong!" });
  }

  const text = message.toLowerCase();

  // ambil nama organisasi setelah kata "dari"
  const getOrgName = () => {
    const parts = text.split("dari");
    return parts[1] ? parts[1].trim() : null;
  };

  const queryJabatan = (jabatan, label) => {
    const orgName = getOrgName();

    if (!orgName) {
      return res.json({
        reply: `Contoh: siapa ${label.toLowerCase()} dari BEM`
      });
    }

    const sql = `
      SELECT o.nama_organisasi, p.nama 
      FROM organizations o
      JOIN pengurus p ON o.id = p.org_id
      WHERE LOWER(p.jabatan) = ?
      AND LOWER(o.nama_organisasi) LIKE ?
      LIMIT 1
    `;

    db.query(sql, [jabatan, `%${orgName}%`], (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.json({
          reply: `${label} dari ${orgName} tidak ditemukan`
        });
      }

      res.json({
        reply: `${label} dari ${result[0].nama_organisasi} adalah ${result[0].nama}`
      });
    });
  };

  // =========================
  // RULE AI
  // =========================
  if (text.includes("ketua")) {
    return queryJabatan("ketua", "Ketua");
  }

  if (text.includes("wakil")) {
    return queryJabatan("wakil", "Wakil");
  }

  if (text.includes("sekretaris")) {
    return queryJabatan("sekretaris", "Sekretaris");
  }

  if (text.includes("bendahara")) {
    return queryJabatan("bendahara", "Bendahara");
  }

  if (text.includes("advisor")) {
    return queryJabatan("advisor", "Advisor");
  }

  // =========================
  // DESKRIPSI
  // =========================
  if (text.includes("apa itu") || text.includes("deskripsi")) {
    const orgName = text.split("itu")[1]?.trim();

    if (!orgName) {
      return res.json({ reply: "Contoh: apa itu BEM" });
    }

    const sql = `
      SELECT * FROM organizations
      WHERE LOWER(nama_organisasi) LIKE ?
      LIMIT 1
    `;

    db.query(sql, [`%${orgName}%`], (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.json({ reply: "Organisasi tidak ditemukan" });
      }

      res.json({
        reply: result[0].deskripsi
      });
    });

    return;
  }

  // =========================
  // DEFAULT
  // =========================
  res.json({
    reply: "Saya bisa bantu info organisasi 😊\nContoh:\n- siapa ketua dari BEM\n- siapa bendahara dari UKM Musik"
  });
});

// =======================
app.listen(5001, () => {
  console.log("Server jalan di http://localhost:5001");
});