import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress
} from '@mui/material'
import api from '../api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [params] = useSearchParams()
  const query = (params.get('q') || '').toLowerCase()
  const cat = params.get('cat')

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data))
      .finally(() => setLoading(false))
  }, [])

  const filtered = products.filter(p => {
  const name = (p.name || '').toLowerCase()
  const desc = (p.description || '').toLowerCase()

  if (cat === 'electronics') {
    return ['keyboard', 'mouse', 'headphones', 'monitor', 'usb hub', 'webcam', 'desk lamp']
      .some(k => name.includes(k))
  }
  if (cat === 'accessories') {
    return ['mouse pad', 'laptop stand'].some(k => name.includes(k))
  }
  if (cat === 'deals') {
    return name.includes('valentino') || Number(p.price) < 500
  }

  return name.includes(query) || desc.includes(query)
})

  if (loading) {
    return (
      <Box sx={{ bgcolor: '#eaeded', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box sx={{ bgcolor: '#eaeded', minHeight: '80vh', py: 4 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: '#232f3e',
            color: 'white',
            p: 3,
            mb: 3,
            borderRadius: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Box>
            <Typography variant="h4" fontWeight="bold">Welcome to MiniMarket</Typography>
            <Typography>Best deals on computer accessories</Typography>
          </Box>
          <Button
            variant="contained"
            component={Link}
            to="/register"
            sx={{ bgcolor: '#febd69', color: '#131921', fontWeight: 'bold' }}
          >
            Start Shopping
          </Button>
        </Box>

        <Typography variant="h5" fontWeight="bold" gutterBottom>
          {query ? `Results for "${query}"` : 'Featured Products'}
        </Typography>

        <Grid container spacing={3}>
          {filtered.map(p => (
            <Grid item key={p.id} xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 2 }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  {p.imageUrl ? (
                    <Box
                      component="img"
                      src={p.imageUrl}
                      alt={p.name}
                      sx={{ width: '100%', height: 180, objectFit: 'contain', borderRadius: 1, mb: 2 ,bgcolor: '#f3f4f6', p: 1}}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: 180,
                        bgcolor: '#f3f4f6',
                        borderRadius: 1,
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#6b7280',
                        fontWeight: 'bold'
                      }}
                    >
                      {p.name}
                    </Box>
                  )}
                  <Typography variant="h6" fontWeight="bold">{p.name}</Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 1,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {p.description}
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    ${p.price}
                  </Typography>
                  <Typography variant="body2" color={p.stock > 0 ? 'success.main' : 'error.main'}>
                    {p.stock > 0 ? `In Stock (${p.stock})` : 'Out of Stock'}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    component={Link}
                    to={`/products/${p.id}`}
                    sx={{
                      bgcolor: '#ffd814',
                      color: '#111',
                      fontWeight: 'bold',
                      '&:hover': { bgcolor: '#f7ca00' }
                    }}
                  >
                    View Product
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filtered.length === 0 && (
          <Typography sx={{ mt: 4 }}>No products found.</Typography>
        )}
      </Container>
    </Box>
  )
}