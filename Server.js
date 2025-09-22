const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2');
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Sai@123',
    database: 'tickets'
})

db.connect((err) => {
    if (err) {
        console.log("Error connecting to the database");
      return  
    }
    console.log("Connected to the database");
})

app.get('/', (req, res) => {
    console.log('Default Route');
    
})

app.post('/add-item', (req, res) => {
    console.log(req.body); 
     
   db.query(`insert into ticketlistItems(ticketDescription) values('${req.body.text}')` , (err, result) => {
      if(err) {
        console.log("Error inserting data")
          return
      }
    console.log("Data inserted successfully")
  })
res.send("added successfully!")
})
             


app.listen(3000, () => {
    console.log('Server is running on port 3000')
})
