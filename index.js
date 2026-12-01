import express from 'express'
import mongoose from 'mongoose';
import 'dotenv/config';

const CONNECTION_STRING = process.env.CONNECTION_STRING;



const app = express()

app.get('/', (req, res) => {
  res.send('node API server v1.1')
})

// stopped here
app.post('/api/products', (req, res) => {})

mongoose.connect(CONNECTION_STRING)
  .then(() => {
    console.log('Connected!')
    app.listen(3000, () => {
      console.log("Hello from backend!")
    })
  })

  .catch((e) => {
    console.log("Something went wrong!", e)
  })
