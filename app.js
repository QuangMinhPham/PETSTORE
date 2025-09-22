const cors = require('cors');
const express = require('express');

const app = express();
const auth = require('./routes/auth');
const user = require('./routes/user');
const admin = require('./routes/admin')
const products = require('./routes/products');
const {isAdmin} = require('./controllers/web_controllers')
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: false })); 
app.use(express.static('./public-test1')); 
app.use(cookieParser());  // Middleware để parse cookie

app.use('/user',user);
app.use('/admin',admin);
app.use('/products',products);
app.use('/auth',auth);
// app.use(express.static(path.join(__dirname, "public-test1")));

console.log(__dirname)

app.listen(3000, () => {
    console.log('Server is listening on port 3000...');
});

process.on('SIGINT', () => {
    connect.end((err) => {
        if (err) {
            console.error("Error closing the connection: " + err.stack);
        }
        console.log("Database connection closed.");
        process.exit(0);
    });
});
