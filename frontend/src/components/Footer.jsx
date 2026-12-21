import { Box, Typography, Container } from '@mui/material'

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Box sx={{ mt: 'auto' }}>
      <Box
        onClick={handleBackToTop}
        sx={{
          bgcolor: '#37475a',
          color: 'white',
          textAlign: 'center',
          py: 1.5,
          cursor: 'pointer',
          '&:hover': { bgcolor: '#485769' }
        }}
      >
        <Typography variant="body2">Back to top</Typography>
      </Box>

      <Box sx={{ bgcolor: '#232f3e', color: 'white', py: 4 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                MiniMarket
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Web Design and Programming Course Project
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
                React + Material UI + Spring Boot + PostgreSQL
              </Typography>
            </Box>

            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Developed by Berkin Şen
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}