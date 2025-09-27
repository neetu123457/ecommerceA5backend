//fs- filesystem--->write rename unlink
//const fs=require('fs')
//fs.unlink('dummy.txt',function(err){
    //if(err) throw err;
    //console.log("File deleted")
//})

//fs- filesystem - - - > write rename unlink
//const fs=require('fs');
//const { link } = require('fs/promises');
//fs.writeFile('a.txt','hello',function(err){
    
    //if(err) throw err;
    //console.log("File deleted")
    
//})



//const fs=require('fs')
//fs.readFile('abc.txt','utf-8',function(err,data){
    //if(err) throw err;
    //console.log(data)
//})


//const http = require('http');

//const server = http.createServer((req, res) => {
  //res.end('Hello from Node.js HTTP server!');
//});

//server.listen(3000, () => {
  //console.log('Server running on port 3000');
//});
app.get('/products',function(req,res){
    res.send("Server is active");
})
//api --> get all products
//name
//price
//image
//qty
app.get('/products',function(req,res){
    res.json([{
        id:1,
        name:"Premium Bag",
        price:1000,
        image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696461/samples/ecommerce/leather-bag-gray.jpg",
        qty:50
    },{
        id:2,
        name:"Watch",
        price:2000,
        image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696459/samples/ecommerce/analog-classic.jpg",
        qty:20
    },{
        id:3,
        name:"Coffee",
        price:800,
        image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757698473/Gemini_Generated_Image_duo8bkduo8bkduo8_kqgwvm.png",
        qty:15
    },{
        id:4,
        name:"Bluetooth Speaker",
        price:200,
        image:"https://res.cloudinary.com/dhdepk5ib/image/upload/v1757698472/Gemini_Generated_Image_z6124hz6124hz612_3_atjkpb.png",
        qty:90
    }])
})
app.listen(port,function(){
    console.log(`the server is running on ${port}`);
})


//const express=require('express');
//const app=express();
//const port=3000
//app.get('/',function(req,res){
    //res.send("hello this is server");
//})     

//app.get('/fact',function(req,res){
    //res.json({
       // data:"cat is an animal "
    //})
//})

//app.get('/products',function(req,res){
    //res.json([{
       // name:"iphone",
       // price:80000,
       // qty:400
    //},{
       // name:"lenovo",
       // price:100000,
       // qty:10000
    
    //}])
//})
