import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Typography,
  Button,
  Box,
  TextField,
  Alert,
  Divider,
  Card,
  CircularProgress
} from '@mui/material'
import api from '../api'
import { useAuth } from '../AuthContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [product, setProduct] = useState(null)
  const [questions, setQuestions] = useState([])
  const [questionText, setQuestionText] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadProduct = () => {
    api.get(`/products/${id}`).then(res => setProduct(res.data))
  }

  const loadQuestions = () => {
    api.get(`/questions/product/${id}`).then(res => setQuestions(res.data))
  }

  useEffect(() => {
    loadProduct()
    loadQuestions()
    setLoading(false)
  }, [id])

  const handleBuy = async () => {
    setError('')
    setMessage('')
    if (!user) {
      navigate('/login')
      return
    }
    try {
      await api.post('/buy', { productId: Number(id), quantity })
      setMessage('Purchase successful!')
      loadProduct()
    } catch (e) {
      setError(e.response?.data || 'Purchase failed')
    }
  }

  const handleAsk = async () => {
    setError('')
    if (!user) {
      navigate('/login')
      return
    }
    try {
      await api.post('/questions', { productId: Number(id), questionText })
      setQuestionText('')
      loadQuestions()
    } catch (e) {
      setError(e.response?.data || 'Failed to submit question')
    }
  }

  if (loading) {
    return <Container sx={{ py: 4 }}><CircularProgress /></Container>
  }

  if (!product) {
    return <Container sx={{ py: 4 }}>Product not found.</Container>
  }

  return (
    <Container sx={{ py: 4 }}>
      {product.imageUrl && (
        <Box
          component="img"
          src={product.imageUrl}
          alt={product.name}
          sx={{
            width: '100%',
            maxHeight: 360,
            objectFit: 'contain',
            borderRadius: 2,
            mb: 3,
            bgcolor: '#fff',
            p: 2,
            border: '1px solid #e5e7eb'
          }}
        />
      )}

      <Typography variant="h4" gutterBottom>{product.name}</Typography>
      <Typography color="text.secondary" paragraph>{product.description}</Typography>
      <Typography variant="h5">${product.price}</Typography>
      <Typography sx={{ mb: 3 }}>Stock: {product.stock}</Typography>

      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          label="Quantity"
          type="number"
          value={quantity}
          onChange={e => setQuantity(Number(e.target.value))}
          inputProps={{ min: 1 }}
          sx={{ width: 120 }}
        />
        <Button variant="contained" onClick={handleBuy}>Buy</Button>
      </Box>

      {message && <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert>}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

      <Divider sx={{ my: 4 }} />

      <Typography variant="h5" gutterBottom>Questions & Answers</Typography>

      {user && (
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <TextField
            label="Ask a question"
            fullWidth
            value={questionText}
            onChange={e => setQuestionText(e.target.value)}
          />
          <Button variant="contained" onClick={handleAsk}>Ask</Button>
        </Box>
      )}

      {questions.length === 0 ? (
        <Typography color="text.secondary">No questions yet.</Typography>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {questions.map(q => (
            <Card key={q.id} sx={{ p: 2 }}>
              <Typography><strong>Q:</strong> {q.questionText}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                by {q.user?.username}
              </Typography>
              {q.answerText && (
                <Typography sx={{ mt: 1.5 }}>
                  <strong>A:</strong> {q.answerText}
                </Typography>
              )}
            </Card>
          ))}
        </Box>
      )}
    </Container>
  )
}