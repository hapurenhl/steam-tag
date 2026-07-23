import express from 'express'
import axios from 'axios'

const app = express()
const PORT = 3001

app.use(express.json())

app.get('/api/steam/:appId', async (req, res) => {
  const startTime = Date.now()
  
  const { appId } = req.params
  const { cc = 'cn', l = 'zh' } = req.query

  console.log(`[REQUEST] /api/steam/${appId} received`)
  console.log(`[PARAMS] appId=${appId}, cc=${cc}, l=${l}`)

  try {
    const response = await axios.get(
      `https://store.steampowered.com/api/appdetails?appids=${appId}&cc=${cc}&l=${l}`
    )

    const data = response.data[appId]
    if (data && data.success) {
      const duration = Date.now() - startTime
      console.log(`[SUCCESS] /api/steam/${appId} - ${duration}ms`)
      res.json(data.data)
    } else {
      const duration = Date.now() - startTime
      console.log(`[NOT_FOUND] /api/steam/${appId} - ${duration}ms`)
      res.status(404).json({ error: 'Game not found' })
    }
  } catch (error) {
    const duration = Date.now() - startTime
    console.log(`[ERROR] /api/steam/${appId} - ${duration}ms`)
    console.error('Steam API error:', error)
    res.status(500).json({ error: 'Failed to fetch game data' })
  }
})

app.listen(PORT, () => {
  console.log(`[SERVER] Running on http://localhost:${PORT}`)
})