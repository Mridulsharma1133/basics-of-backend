import express from "express"
const app = express()

app.use(express.json())


const port = 3001

const users = []
let UserID = 1

// Create User
app.post("/user",(req,res)=>{
    const{name, email} = req.body;
    const newUser = {
        id: UserID++,
        name,
        email
    }
    users.push(newUser)
    res.status(201).json(newUser)
})


//getting a user
app.get("/user", (req, res)=>{
    res.status(200).send(users)
})

//updating a user
app.put("/user/:id",(req,res)=>{
    const user = users.find(user => user.id === parseInt(req.params.id))
    if(!user) return res.status(404).send("User not found")
    
    const {name, email} = req.body
    user.name = name
    user.email = email
    res.status(200).send(user)
})

//deleting a user
app.delete("/user/:id",(req,res)=>{
    const user = users.find(user => user.id === parseInt(req.params.id))
    if (user === -1) {
        res.status(404).send("No user found")
    }
    users.splice(user, 1)
    res.status(204).send("deleted")
}) 


app.get("/", (req,res)=>{
    res.send("server is running")
})

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}  `)
})