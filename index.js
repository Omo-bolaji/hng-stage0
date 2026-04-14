const express = require('express')
const app = express()

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  next()
})

app.get('/api/classify', async (req, res) => {
  const name = req.query.name

  if (!name || name.trim() === '') {
    return res.status(400).json({ status: 'error', message: 'Name parameter is missing or empty' })
  }

  if (typeof name !== 'string') {
    return res.status(422).json({ status: 'error', message: 'Name must be a string' })
  }

  try {
    const response = await fetch(`https://api.genderize.io?name=${name}`)
    const data = await response.json()

    if (!data.gender || data.count === 0) {
      return res.status(404).json({ status: 'error', message: 'No prediction available for the provided name' })
    }

    const is_confident = data.probability >= 0.7 && data.count >= 100

    return res.status(200).json({
      status: 'success',
      data: {
        name: data.name,
        gender: data.gender,
        probability: data.probability,
        sample_size: data.count,
        is_confident,
        processed_at: new Date().toISOString()
      }
    })
  } catch (error) {
    return res.status(502).json({ status: 'error', message: 'Failed to reach upstream API' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})