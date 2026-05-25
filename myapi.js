// Import Server
const express = require("express")

// Create Object of the Server
const app = express()

app.use(express.json()) // Middleware to parse JSON bodies

app.post('/register', (req, res) => {
    const { name, password } = req.body
    res.json({
        message: "User registered successfully",
        user: name
    })
})

app.post('/login', (req, res) => {
    const { name, password } = req.body

    res.json({
        message: "User logged in successfully",
        user: name
    })
})

app.get('/search', (req, res) => {
    const {name} = req.query
    res.json({
        message: `Search results for ${name}`,
        results: [
            { id: 1, name: `${name}` },
        ]
    })
})

app.put('/update', (req, res) => {
    const { name, newName } = req.body
    res.json({
        message: `User ${name} updated to ${newName}`,
        user: newName
    })
})

app.delete('/delete', (req, res) => {
    const { name } = req.body
    res.json({
        message: `User ${name} deleted successfully`
    })
})

// Start the express server. 5000 is the PORT Number
app.listen(3001, () => {
    console.log("Server is running on port 3001")
})