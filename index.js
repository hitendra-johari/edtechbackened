
const express=require("express")
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const user=require("./Model/user")
const contact=require("./Model/contact")
const batch=require("./Model/batch")
const course=require("./Model/course")
require("./config")
const app=express()
const cors=require("cors")

const PORT = 5600;
const SECRET_KEY = 'mysecretkey';


app.use(express.json())
app.use(cors())
//-------------------------------------------signup---------------------
app.post('/signup', async (req, res) => {
  const { username,password,Email,Mobile} = req.body;

  try {
    const existingUser = await user.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new user({ username, password: hashedPassword,Email,Mobile});
    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// ------------------------------------login ----------------------


app.post('/login', async (req, res) => {
  const {username, password } = req.body;

  try {
    const user1 = await user.findOne({ username });
    if (!user1) return res.status(401).json({ message: 'Invalid credentials' });

    const validPassword =  bcrypt.compare(password, user1.password);
    if (!validPassword) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user1._id, username: user1.username }, SECRET_KEY, {
      expiresIn: '1h',
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Server error during login' });
  }
});

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Token not provided' });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });

    req.user = user;
    next();
  });
}

app.get('/delete', authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, you accessed protected data.` });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// app.delete("/signup/:id",  async (req, resp)=>{
//     let data = await user.deleteOne({_id:req.params.id});
//     resp.send("done")
// })


//------------------------login-----------------------
// app.post("/login", async(req,resp)=>{
//     const data = new user(req.body)
//     let result =await data.save()
//     console.log(result)
//     resp.send("done hogya")
// })
// app.get("/login",async(req,resp)=>
// {
// const data= await user.find()
// resp.send(data)
// })
// app.delete("/login/:id",  async (req, resp)=>{
//     let data = await user.deleteOne({_id:req.params.id});
//     resp.send("done")
// })


// ------------------------------------------------Contact------------------------------------
// app.post("/contact",async(req,resp)=>{
//     const data= new contact(req.body)
//     let result=await data.save()
//     resp.send("done")
//     console.log(result)
// })
// app.get("/contact",async(req,resp)=>
// {
// const data= await contact.find()
// resp.send(data)
// })
// app.delete("/contact/:id",  async (req, resp)=>{
//     let data = await contact.deleteOne({_id:req.params.id});
//     resp.send("done")
// })


//-----------------------------------------batch------------------------
app.post("/batch",async(req,resp)=>{
    const data= new batch(req.body)
    let result=await data.save()
    resp.send("done batch")
    console.log(result)
})
app.get("/batch1",async(req,resp)=>
{
const data= await batch.find()
resp.send(data)
})

// app.get("/batch/:_id",async(req,resp)=>
// {
//     const data= await batch.findOne(req.params)
//     resp.send(data)
// })

app.get("/batch2/:key", async (req, resp) => {
  let data = await batch.find({
    "$or": [
      { CourseName: { $regex: req.params.key } },
      {   Faculty: { $regex: req.params.key } },
      { Date: { $regex: req.params.key } },
      { Time: { $regex: req.params.key } },
      { ModeOfTrainging: { $regex: req.params.key } },
      { BatchType: { $regex: req.params.key } },
    ]
  }); 
  resp.send(data)
})

// app.delete("/batch/:id",  async (req, resp)=>{
//     let data = await batch.deleteOne({_id:req.params.id});
//     resp.send("done")
// })

// ---------------------------------------course-----------------------------
// app.post("/course",async(req,resp)=>{
//     const data= new course(req.body)
//     const result=await data.save()
//     resp.send("done course")
//     console.log(result)
// })
// app.get("/course",async(req,resp)=>
// {
// const data= await batch.find()
// resp.send(data)
// })
// app.get("/course/:key", async (req, resp) => {
//   let data = await course.find({
//     "$or": [
//       { FullName: { $regex: req.params.key } },
//       {   Mobile: { $regex: req.params.key } },
//       {   Email: { $regex: req.params.key } }
//     ]
//   }); 
//   resp.send(data)

// })
// app.delete("/course/:id",  async (req, resp)=>{
//     let data = await course.deleteOne({_id:req.params.id});
//     resp.send("done")
// })
// app.listen(5600)