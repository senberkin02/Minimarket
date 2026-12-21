import { useEffect, useState } from 'react'
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Card
} from '@mui/material'
import api from '../api'

export default function Admin() {
  const [tab, setTab] = useState(0)
  const [products, setProducts] = useState([])
  const [questions, setQuestions] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    imageUrl: ''
  })
  const [stockValues, setStockValues] = useState({})
  const [answers, setAnswers] = useState({})

  const loadProducts = () => {
    api.get('/products').then(res => setProducts(res.data))
  }

  const loadQuestions = () => {
    api.get('/questions/all').then(res => setQuestions(res.data))
  }

  useEffect(() => {
    loadProducts()
    loadQuestions()
  }, [])

  const clearMessages = () => {
    setError('')
    setMessage('')
  }

  const handleAddProduct = async () => {
    clearMessages()
    try {
      await api.post('/products', {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: form.imageUrl
      })
      setMessage('Product added')
      setForm({ name: '', description: '', price: '', stock: '', imageUrl: '' })
      loadProducts()
    } catch (e) {
      setError(e.response?.data || 'Failed to add product')
    }
  }

  const handleUpdateStock = async (id) => {
    clearMessages()
    const value = stockValues[id]
    if (value === '' || value === undefined) {
      setError('Enter a stock value')
      return
    }
    try {
      await api.put(`/products/${id}/stock?stock=${value}`)
      setMessage('Stock updated')
      setStockValues({ ...stockValues, [id]: '' })
      loadProducts()
    } catch (e) {
      setError(e.response?.data || 'Failed to update stock')
    }
  }

  const handleAnswer = async (questionId) => {
    clearMessages()
    try {
      await api.post('/questions/answer', {
        questionId,
        answerText: answers[questionId]
      })
      setMessage('Answer submitted')
      setAnswers({ ...answers, [questionId]: '' })
      loadQuestions()
    } catch (e) {
      setError(e.response?.data || 'Failed to submit answer')
    }
  }

  const handleDelete = async (id) => {
    clearMessages()
    try {
      await api.delete(`/products/${id}`)
      setMessage('Product deleted')
      loadProducts()
    } catch (e) {
      setError(e.response?.data || 'Failed to delete product')
}
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Admin Panel</Typography>

      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Add Product" />
        <Tab label="Update Stock" />
        <Tab label="Answer Questions" />
      </Tabs>

      {tab === 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 500 }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <TextField
            label="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <TextField
            label="Price"
            type="number"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
          />
          <TextField
            label="Stock"
            type="number"
            value={form.stock}
            onChange={e => setForm({ ...form, stock: e.target.value })}
          />
          <TextField
            label="Image URL"
            value={form.imageUrl}
            onChange={e => setForm({ ...form, imageUrl: e.target.value })}
            placeholder="/images/keyboard.jpg or https://..."
          />
          <Button variant="contained" onClick={handleAddProduct}>Add Product</Button>
        </Box>
      )}

      {tab === 1 && (
        <Table>
          <TableHead>
  <TableRow>
    <TableCell>Product</TableCell>
    <TableCell>Current Stock</TableCell>
    <TableCell>New Stock</TableCell>
    <TableCell>Update</TableCell>
    <TableCell>Delete</TableCell>
  </TableRow>
</TableHead>
          <TableBody>
            {products.map(p => (
              <TableRow key={p.id}>
                <TableCell>
                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.stock}</TableCell>
                <TableCell>
                  <TextField
                    type="number"
                    size="small"
                    value={stockValues[p.id] || ''}
                    onChange={e => setStockValues({ ...stockValues, [p.id]: e.target.value })}
                    sx={{ width: 100 }}
                  />
                </TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => handleUpdateStock(p.id)}
                  >
                    Update
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {tab === 2 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {questions.length === 0 ? (
            <Typography color="text.secondary">No questions.</Typography>
          ) : (
            questions.map(q => (
              <Card key={q.id} sx={{ p: 2 }}>
                <Typography><strong>Product:</strong> {q.product?.name}</Typography>
                <Typography><strong>User:</strong> {q.user?.username}</Typography>
                <Typography sx={{ mt: 1 }}><strong>Q:</strong> {q.questionText}</Typography>
                {q.answerText ? (
                  <Typography sx={{ mt: 1 }}><strong>A:</strong> {q.answerText}</Typography>
                ) : (
                  <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                    <TextField
                      size="small"
                      fullWidth
                      label="Write answer"
                      value={answers[q.id] || ''}
                      onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })}
                    />
                    <Button variant="contained" onClick={() => handleAnswer(q.id)}>
                      Send
                    </Button>
                  </Box>
                )}
              </Card>
            ))
          )}
        </Box>
      )}
    </Container>
  )
}