import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/users", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Himanshu",
    },
    {
      id: 2,
      name: "Sagar",
    },
    {
      id: 3,
      name: "Jatin",
    },
    {
      id: 4,
      name: "Hitesh",
    },
    {
      id: 5,
      name: "Manish",
    },
    {
      id: 6,
      name: "Vipul",  
    }
  ]);
});

app.get("/health", (req, res) => {
  res.send("OK");
});

app.get("*name",(req,res)=>{
  res.sendFile("./public/index.html",{root:__dirname})
})


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});