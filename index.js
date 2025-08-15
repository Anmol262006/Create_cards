const express =  require('express');
const path =  require('path');
const usermodel =  require('./models/user');
const user = require('./models/user');
const app = express();
const port = 3000 ;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine' , 'ejs') ; 

app.get('/' ,(req,res) =>  {
   res.render('home')
});

app.get('/read' ,async (req,res) =>  {
    let users =await usermodel.find();
   res.render('read' , {users})
});

app.post('/create' ,async (req,res) =>  {

   let {name , image , email} =req.body ;
try {
       const user = await usermodel.create({
    name:name , image:image , email:email
   })
   res.redirect('/read'); 
    
} catch (err) {
    if (err.code === 11000) {
      res.render('Error', { err });  
    } else {
      res.render('Error', { err: { message: 'Something went wrong' } });
    }
}



});

app.get('/delete/:id' ,async (req,res) => {
    const users =await usermodel.findOneAndDelete({_id : req.params.id})
     res.redirect('/read')
})

app.get("/update/:id", async (req, res) => {
 

const users =  await usermodel.findById(req.params.id)
  res.render('edit' , {users});
  
});

app.post("/update/:id" ,async (req,res) => {
   let {name , email , image} = req.body ; 
   const users = await usermodel.findByIdAndUpdate(req.params.id,{name , email , image});
   res.redirect('/read');
})

app.listen(port , ()=> {
    console.log(`Server is running at the http://localhost:${port}`);
    
})