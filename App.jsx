await productmodel.insertMany([
    {
    id: 2,
    name: "Watch",
    price: 2000,
    image: "https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696459/samples/ecommerce/analog-classic.jpg",
    qty: 20
},{
    id: 3,
    name: "Coffee",
    price: 800,
    image: "https://res.cloudinary.com/dhdepk5ib/image/upload/v1757698473/Gemini_Generated_Image_duo8bkduo8bkduo8_kqgwvm.png",
    qty: 15
}])



// GET all products
app.get('/products',function(req, res) {
    res.json(products);
});

//api---> add products
app.post('/products',function(req,res){
  const{id,name,price,image}=req.body
  let newproduct={id,name,price,image}
  products.push(newproduct);
  res.json({
    message:"product added successfully",
    newproduct
  })
})