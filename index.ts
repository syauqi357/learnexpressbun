import express from "express";
import cors from "cors";

const app = express();
const INDEXTS_PORT = process.env.PORT;
app.use(express.json())
app.use(cors())

interface User_data {
  username: string;
  age: number;
}

const users: User_data[] = [
   {
      username:"syauqi", 
      age:20
   },
]

app.get("/users", (req, res) =>
  res.json({
    users
  }),
);

app.post("/users", (req,res)=> {
   const user: User_data = req.body
   users.push(user)
   res.json({created:true, user})
})

app.get("/", (req, res) => {
  res.send("hello, bun from bun");
});

app.listen(INDEXTS_PORT, () => {
  console.log("port is running in " + INDEXTS_PORT);
});
