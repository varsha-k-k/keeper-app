import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();



const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.static("public"));
app.use(express.json()); 

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
db.connect();

  app.get("/",async(req,res)=>
  {
    try{
          const result=await db.query("SELECT * FROM keeper ORDER BY id DESC");
    res.json(result.rows);
    }
    catch(err)
    {
      console.log(err);
          res.status(500).send("Error fetching notes");
    }

  });

    app.post("/add",async(req,res)=>
  {
    try{
      const{title,content}=req.body;
          const result=await db.query("INSERT INTO keeper(title,content) VALUES ($1,$2) RETURNING * ",[title,content]);
    res.json(result.rows[0]);
    }
    catch(err)
    {
      console.log(err);
          res.status(500).send("Error adding notes");
    }

  });

  app.delete("/delete/:id",async(req,res)=>
  {
    try{
      const{id}=req.params;
      const result=await db.query("DELETE FROM keeper WHERE id=$1 RETURNING *",[id]);
      res.json(result.rows[0]);
    }
    catch(err)
    {
      console.log(err);
      res.status(500).send("Error deleting notes");
    }
  });

  
  app.listen(port,()=>
  {
    console.log(`server running successfully on port ${port}`);
  });