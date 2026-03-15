import express from "express";

const app = express();
const port = 3000;
app.use(express.json())


interface User {
  username: string;
  age: number;
}

app.get("/users", (req, res) =>
  res.json({
    User: [
      {
        username: "syauqi",
        age: 22.4,
      },
    ],
  }),
);

app.post("/users", (req,res)=> res.json({[req.body.username]}))

app.get("/", (req, res) => {
  res.send("hello, bun from bun");
});

app.listen(port, () => {
  console.log("port is running in " + port);
});
