import express from 'express'
import dbconnect from './dbconfig/db.js';
import router from './router/router.js';
import cors from 'cors'

const app = express();
app.use(cors(   ))
app.use(express.json())

const PORT = 8800
dbconnect()

app.use("/api", router)
app.listen(PORT, () => {
    console.log("server is running....");

})