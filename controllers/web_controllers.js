const jwt = require('jsonwebtoken');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const path = require('path');
const multer = require('multer');
const jwt_decode = require('jwt-decode');
const express = require("express");
const cookieParser = require("cookie-parser");
// const dotenv = require('dotenv');
// dotenv.config();


const saltRounds = 10;
const dirname = path.dirname(path.dirname(__filename));
console.log(dirname)
const JWT_SECRET = 'my_secret_key_encoded';

const connect = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Quangminh1@",
    database: "web",
    port: 3307
});

connect.connect((err) => {
    if (err) {
        console.error("Database connection failed: " + err.stack);
        return;
    }
    console.log("Connected to the database.");
});

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public-test1/images/'); 
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

const signup = (req, res) => {
    const { name, email, password } = req.body;

    bcrypt.hash(password,saltRounds,(err, hash )=>{
        if(err) {
            console.error("Error hash pass:"+err.stack);
            return res.status(500).send("Error processing password.");
        }
        else {
            console.log('hash oke ');
        }

        const sql = "INSERT INTO users_accounts(account_name, email, password) VALUES (?, ?, ?)";

        connect.query(sql, [name, email, hash], (err, results) => {
            if (err) {
                console.error("Error inserting data: " + err.stack);
                return res.status(500).send("Error inserting data.");
            }
            console.log("1 record inserted.");
            res.send("User added successfully!");
        });
    });
}

const login = (req,res) => {
    const { email , password } = req.body;

    const sql="select * from users_accounts where email=?"

    connect.query(sql, [email], (err, results)=>{
        if(err) {
            console.log('Error fetching data :'+err.stack);
            res.status(500).send("Xảy ra lỗi gì rồi ấy?!")
        }

        if(results.length === 0) {
            return res.status(404).send("Tài khoản này không tồn tại !")
        }

        const user= results[0];
        const storePassHash = user.password;

        bcrypt.compare(password, storePassHash, (err, isMatch) => {
            if (err) {
                console.log("Error comparing password: " + err.stack);
                return res.status(500).send("Lỗi truy vấn mật khẩu");
            }
            if (isMatch) {
                const token = jwt.sign(
                    { 
                        account_id: user.account_id,
                        account_name: user.account_name,
                        role: user.role
                    },
                    JWT_SECRET,
                    { expiresIn: '2h' }
                );
                console.log('Generated token:',token);
                console.log('Sign in with role :', user.role);
                if(user.role=='admin') {
                    return res.status(200).json({ message: "Đăng nhập thành công với role Admin!", token , URL_directLink:"/admin"});
                }
                else {
                    return res.status(200).json({ message: "Đăng nhập thành công!", token });
                }
            } else {
                return res.status(401).send("Sai mật khẩu òi !");
            }
        })
    })
}

function authenticateToken(req, res, next) {
    const authHeader = req.get('Authorization');
    console.log("Authorization header:", authHeader); 
    if (!authHeader || !authHeader.startsWith('Bearer')) {
        console.log('No token provided or incorrect format'); 
        return res.status(401).send('Access denied: No token provided or incorrect format.');
    } 

    const token = authHeader.split(' ')[1];
    console.log("Token value received:", token);

    jwt.verify(token, JWT_SECRET, (err, user) => {  
        if (err) {
            console.log("Token verification error:", err); 
            return res.status(403).send('Invalid token');
        }
        else{
            console.log("Token verified successfully:", user);
            req.user = user;
        }
        next();
    });
}

const isAdmin = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    console.log('authHeader của hàm isAdmin:',authHeader);

    if (!authHeader) {
        console.error('Authorization header is missing ,hàm isAdmin1');
        return res.status(401).json({ error: 'Authorization header is missing , hàm isAdmin2' });
    }

    const token = authHeader.split(' ')[1];
    // const token = req.cookies.token;
    console.log('token của cookiess',token);
    if (!token) {
        console.error('Token is missing in Authorization header3');
        return res.status(401).json({ error: 'Token is missing4' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.error('Invalid token:', err.message);
            return res.status(403).json({ error: 'Invalid token' });
        }

        if (!decoded.role || decoded.role !== 'admin') {
            console.error('Access denied: User is not an admin');
            return res.status(403).json({ error: 'Access denied: You do not have admin privileges' });
        }

        req.admin = decoded; 
        next(); 
    });
};

const admin_hompage = (req, res) => {
    // if (!req.admin || req.admin.role !== 'admin') {
    //     console.log("Không phải admin, không thể truy cập");
    //     return res.status(403).send("You are not administrator!");
    // } else {
    res.sendFile(path.join(dirname,'public-test1','admin.html'))
    
    // }
};

const fetch_admin = (req, res, next) => {
    res.sendFile(path.join(dirname, 'public-test1', 'fetch_admin.html'), (err) => {
        if (err) {
            next(err); // Nếu có lỗi, chuyển đến middleware xử lý lỗi
        } else {
            console.log("File đã được gửi thành công!");
            next(); // Tiếp tục middleware tiếp theo sau khi gửi file xong
        }
    });
};


const getAdminProfile = (req, res) => {
    if (!req.admin || !req.admin.account_id || !req.admin.account_name || !req.admin.role) {
        console.log('Lỗi xác thực');
        return res.status(403).send("User not authenticated properly");
    }
    if(req.admin.role!="admin") {
        return res.status(403).send("You are not administator!");
    }
    res.json({
        message:'Admin profile',
        account_id: req.admin.account_id, account_name: req.admin.account_name, role: req.admin.role
    })
}

const getUserProfile = (req, res) => {
    if (!req.user || !req.user.account_id || !req.user.account_name || !req.user.role) {
        console.log('Lỗi xác thực');
        return res.status(403).send("User not authenticated properly");
    }
    console.log('User authenticated, fetching profile');
    res.json({ message: 'User profile', account_id: req.user.account_id, account_name: req.user.account_name, role: req.user.role });
}

const getDatabase_users_accounts = (req, res) => {
    const sql = "SELECT * FROM users_accounts";
    connect.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching data: " + err.stack);
            return res.status(500).send("Error fetching data.");
        }
        res.json(results);
        console.log('add-user file shown')
    });
}

const getProducts = (req, res)=> {
    const sql= "select product_id, product_name , product_linkImage , price , category_name from products inner join categories on products.category_id = categories.category_id"
    connect.query(sql,(err, results )=>{
        if(err) {
            console.error("Error fetching data: "+ err.stack);
            return res.status(500).send("Lỗi ko tải được sản phẩm")
        }
        res.json(results);
    })
}

const getProducts_clothing = (req,res)=> {
        const sql = `select products.product_id, product_name, product_linkImage, price
                    from products
                    join product_pet_type on products.product_id = Product_Pet_Type.product_id
                    join product_categories on product_pet_type.category_id = product_categories.category_id
                    where Product_Pet_Type.category_id=1;`;
        connect.query(sql,(err, results )=> 
            {
                if(err) {
                    console.error("Error fetching data: "+ err.stack);
                    return res.status(500).send("Lỗi ko tải được sản phẩm")
                }
                res.json(results);
        })
}

const link_register_and_login = (req, res) => {
    res.sendFile(path.join(dirname,'public-test1','login.html'))
}


const link_admin_add_products = (req, res) => {
        console.log("Vào được trang rồi");
        res.sendFile(path.join(dirname, 'public-test1', 'add-product.html'));
};

const link_block_page = (req, res) => {
    console.log("Vào được trang rồi");
    res.sendFile(path.join(dirname, 'public-test1', 'blockpage.html'));
};

function removeFirstFolder(fullPath) {
    const normalizedPath = path.normalize(fullPath);
    const parts = normalizedPath.split(path.sep);
    if (parts.length > 1) {
      return parts.slice(1).join(path.sep);
    }
    return normalizedPath;
  }

  const add_products = async (req, res) => {
    const { product_name, price, quantityinstock, description, kind_product, kind_pet } = req.body;
    const imagePath = req.file ? removeFirstFolder(req.file.path) : null;

    const sql1 = "INSERT INTO products (product_name, price, product_linkImage, description, quantityInStock) VALUES (?, ?, ?, ?, ?)";
    const sql2 = "INSERT INTO product_pet_type (product_id, category_id, pet_type_id) VALUES (?, ?, ?)";
    
    try {
        const [result1] = await connect.promise().query(sql1, [product_name, price, imagePath, description, quantityinstock]);
        const productId = result1.insertId;
        const [result2] = await connect.promise().query(sql2, [productId, kind_product, kind_pet]);
        
        res.json({message:"Product added successfully!"});
    } catch (err) {
        console.error("Error:", err);
        res.status(500).send("Error inserting product.");
    }
}



module.exports = {
    signup,
    login,
    authenticateToken,
    isAdmin,
    getAdminProfile,
    getUserProfile,
    getDatabase_users_accounts,
    getProducts,
    getProducts_clothing,
    link_register_and_login,
    link_admin_add_products,
    upload,
    add_products,
    admin_hompage,
    fetch_admin,
    link_block_page
}