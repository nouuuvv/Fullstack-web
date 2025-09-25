const express = require("express")
const app = express()

const port = 3000;
const barangRoutes = require("./route/routing.js");


app.use("/barang", barangRoutes)

app.listen(port, () => {
    console.log(`server berjalan di http://localhost:${port}`)
})