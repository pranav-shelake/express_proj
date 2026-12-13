import 'dotenv/config'
import express from 'express'

const app = express()

const port = process.env.PORT || 3000

// // Create routes :
// app.get("/", (req, res) => {   // Handle GET requests/ Retrieve data
//     res.send("hello there! \n Oreder your tea")
// })

// app.get("/ice-tea", (req, res) => {
//     res.send("Oreder ice tea here!")
// })


app.use(express.json())      // Register middleware

let teaData = []
let nextId = 1

// add new tea
app.post("/teas",(req, res) => {  // Send/create data
    const {name, price} = req.body
    const newTea = {id: nextId++, name, price}
    teaData.push(newTea)
    res.status(201).send(newTea)
})                   

// get all tea
app.get("/teas", (req, res) => {
    res.status(200).send(teaData)
})

// get a tea by id
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send("Tea not found!")
    }
    res.status(200).send(tea)
})

// update tea
app.put("/teas/:id", (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send("Tea not found!")
    }
    const {name, price} = req.body
    tea.name = name
    tea.price = price
    res.send(200).send(tea)
})

// delete tea
app.delete("/teas/:id", (req, res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id))
    if(index === -1){
        return res.status(404).send("Tea not found!")
    }
    teaData.splice(index, 1)
    return res.status(204).send("deleted !")
})



app.listen(port, () => {
    console.log(`server is running at port ${port}...`)
})
 

