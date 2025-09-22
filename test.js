const express = require('express');
const multer = require('multer');
const mysql = require('mysql2');
const path = require('path');

const app = express();
app.use(express.static('./public-test1'));
app.use(express.urlencoded({ extended: true }));

// Cấu hình lưu trữ cho ảnh bằng Multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public_test2/uploads/'); 
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Cấu hình kết nối MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Quangminh1@',
    database: 'shop',
    port:3307
});

db.connect((err) => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// Xử lý form thêm sản phẩm
app.post('/add-product', upload.single('image'), (req, res) => {
    const { productName, price, description, category } = req.body;
    const imagePath = req.file ? req.file.path : null;

    const sql = "INSERT INTO products (name, price, description, category, image) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [productName, price, description, category, imagePath], (err, result) => {
        if (err) throw err;
        res.send("Product added successfully!");
    });
});

// Lắng nghe port
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
