import { AppBar, Toolbar, Typography, Button, Box, InputBase } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <Box>
      <AppBar position="static" sx={{ bgcolor: '#131921' }}>
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            component={Link}
            to="/"
            variant="h6"
            sx={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Mini<span style={{ color: '#febd69' }}>Market</span>
          </Typography>

          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'white',
              borderRadius: 1,
              px: 1,
              height: 36,
              maxWidth: 600
            }}
          >
            <InputBase
              placeholder="Search MiniMarket"
              sx={{ flexGrow: 1, fontSize: 14 }}
              onChange={(e) => navigate(`/?q=${encodeURIComponent(e.target.value)}`)}
            />
            <SearchIcon sx={{ color: '#131921' }} />
          </Box>

          {user && (
            <Button color="inherit" component={Link} to="/history">
              Purchases
            </Button>
          )}
          {user?.role === 'ADMIN' && (
            <Button color="inherit" component={Link} to="/admin">
              Admin
            </Button>
          )}

          {user ? (
            <>
              <Typography sx={{ color: 'white', fontSize: 14 }}>
                Hello, {user.username}
              </Typography>
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">
                Login
              </Button>
              <Button
                variant="contained"
                component={Link}
                to="/register"
                sx={{ bgcolor: '#febd69', color: '#131921', fontWeight: 'bold' }}
              >
                Register
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>

      <Box sx={{ bgcolor: '#232f3e', color: 'white', px: 3, py: 1, display: 'flex', gap: 2 }}>
  <Button color="inherit" size="small" component={Link} to="/">All Products</Button>
  <Button color="inherit" size="small" component={Link} to="/?cat=electronics">Electronics</Button>
  <Button color="inherit" size="small" component={Link} to="/?cat=accessories">Accessories</Button>
  <Button color="inherit" size="small" component={Link} to="/?cat=deals">Deals</Button>
</Box>
    </Box>
  )
}
