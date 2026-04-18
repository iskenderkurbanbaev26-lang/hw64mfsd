import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())

app.get('/tasks', (req, res) => {
  res.json([
    { id: 1, title: 'Task 1' },
    { id: 2, title: 'Task 2' }
  ])
})

app.listen(5000, () => console.log('Server running'))