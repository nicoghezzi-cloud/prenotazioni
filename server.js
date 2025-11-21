const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors()); // permette richieste da qualsiasi sito

// restituisce prenotazioni
app.get("/bookings", (req, res) => {
    let data = "[]";
    if (fs.existsSync("bookings.json"))
        data = fs.readFileSync("bookings.json", "utf8");
    res.send(data);
});

// salva prenotazioni
app.post("/bookings", (req, res) => {
    fs.writeFileSync("bookings.json", JSON.stringify(req.body, null, 2));
    res.send({ ok: true });
});

// porta fornita automaticamente da Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server online sulla porta " + PORT));
