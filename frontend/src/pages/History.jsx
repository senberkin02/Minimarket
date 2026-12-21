import { useEffect, useState } from 'react'
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  CircularProgress,
  Alert
} from '@mui/material'
import api from '../api'

export default function History() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/history')
      .then(res => setTransactions(res.data))
      .catch(e => setError(e.response?.data || 'Failed to load history'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <Container sx={{ py: 4 }}><CircularProgress /></Container>
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>My Purchases</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {transactions.length === 0 ? (
        <Typography color="text.secondary">No purchases yet.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map(t => (
              <TableRow key={t.id}>
                <TableCell>{new Date(t.date).toLocaleString()}</TableCell>
                <TableCell>{t.product?.name}</TableCell>
                <TableCell>{t.quantity}</TableCell>
                <TableCell>${t.totalPrice}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Container>
  )
}