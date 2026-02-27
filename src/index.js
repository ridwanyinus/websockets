import express from "express";

const app = express();
const PORT = 8000;

app.use(express());

app.get("/", (req, res) => {
  res.send("Hello from Express server");
});

app.listen(PORT, () => {
  console.log(`Server listening on: ${PORT}`);
});
