const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
  res.send("Selamat Datang");
});

router.get("/home", (req, res) => {
  res.send("ini halaman home");
});

router.get("/profil", (req, res) => {
  res.send("ini halaman profil");
});

router.get("/user/snack", (req, res) => {
  res.send("Halaman produk snack");
});

router.get("/user/drink", (req, res) => {
  res.send("Halaman produk soft drink");
});

router.get("/user/snack/:id", (req, res) => {
    const UserId = req.params.id;
  res.send(`Halaman produk snack ID: ${UserId}`);
});

router.get("/user/drink/:id", (req, res) => {
    const UserId = req.params.id;
  res.send(`Halaman produk soft drink ID: ${UserId}`);
});




module.exports = router;