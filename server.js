const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

let products = [];

// LOGIN
app.post('/login', (req,res)=>{
  const {username,password} = req.body;
  if(username === "admin" && password === "1234"){
    return res.json({success:true});
  }
  res.json({success:false});
});

// PRODUCTS
app.get('/products', (req,res)=> res.json(products));

app.post('/products', (req,res)=>{
  const newProduct = { id: Date.now(), ...req.body };
  products.push(newProduct);
  res.json(newProduct);
});

app.delete('/products/:id',(req,res)=>{
  products = products.filter(p=>p.id != req.params.id);
  res.json({success:true});
});

// UPLOAD
const storage = multer.diskStorage({
  destination:(req,file,cb)=> cb(null,'uploads/'),
  filename:(req,file,cb)=> cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({storage});

app.post('/upload', upload.single('image'), (req,res)=>{
  res.json({image:req.file.filename});
});

// DEFAULT ROUTE
app.get('/', (req,res)=>{
  res.sendFile(path.join(__dirname,'login.html'));
});

app.listen(3000, ()=> console.log("Server ishladi: http://localhost:3000"));
