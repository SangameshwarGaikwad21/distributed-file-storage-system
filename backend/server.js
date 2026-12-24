import app from "./app.js";
import ConnectTODB from "./config/db.js";

const PORT = process.env.PORT || 3000

app.listen(PORT,async()=>{
    console.log(`http://localhost:${PORT}`)
    await ConnectTODB()
})