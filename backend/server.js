import express from 'express'
import cors from 'cors'
import authorRoutes from './routes/authorRoutes.js'
const app=express()
app.use(cors())
app.use(express.json())
const PORT=3000

app.use('/author',authorRoutes)

app.listen(PORT,()=>{
    console.log("Server listning on port 3000")
})