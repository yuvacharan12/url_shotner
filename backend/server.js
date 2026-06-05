const Url = require('./models/Url')
const express= require('express')
require('dotenv').config()
const cors = require('cors')
const app = express()
const mongoose = require('mongoose')
const { nanoid } = require('nanoid')
app.use(cors())
app.use(express.json())
mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log('MongoDB Connected')
  })
  .catch((err) => {
    console.error('MongoDB Error:', err)
  })

app.post('/shorten', async (req, res) => {
  try {
    const { url } = req.body

    console.log("Received URL:", url)

    const shortcode = nanoid(6)

    console.log("Generated shortcode:", shortcode)

    const newUrl = new Url({
      url,
      shortcode
    })

    await newUrl.save()

    console.log("Saved Successfully")

    res.json({
      shortenedUrl: `http://localhost:5000/${shortcode}`
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: error.message
    })
  }
})
app.get('/:shortcode',async(req,res)=>{
  try{
    const url = await Url.findOne({ shortcode: req.params.shortcode })
    if (!url) {
        return res.status(404).json({ error: 'URL not found' })
    }
    res.redirect(url.url)
  } catch (error) {
    console.error('Error finding URL:', error)
    res.status(500).json({ error: 'Internal Server Error' })
  }
})
app.listen(5000,()=>{
    console.log('Server is running on port 5000')
})