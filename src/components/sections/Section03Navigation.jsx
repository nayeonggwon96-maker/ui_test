import { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'

// 네비게이션 메뉴 목록
const menuItems = ['홈', '소개', '서비스', '연락처']

/**
 * 03. Navigation 섹션
 * - 데스크톱(md 이상): 메뉴 버튼을 가로로 나열
 * - 모바일(md 미만): 햄버거 아이콘 → 드롭다운 메뉴
 */
function Section03Navigation() {
  // 햄버거 메뉴가 붙을 기준 요소 (null이면 메뉴 닫힘)
  const [anchorEl, setAnchorEl] = useState(null)
  const isMenuOpen = Boolean(anchorEl)

  const handleOpenMenu = (event) => setAnchorEl(event.currentTarget)
  const handleCloseMenu = () => setAnchorEl(null)

  const handleMenuClick = (name) => {
    handleCloseMenu()
    alert(`'${name}' 메뉴를 클릭했습니다!`)
  }

  return (
    // position="static": 페이지 상단에 고정되지 않고 섹션 안에 자연스럽게 배치
    <AppBar position="static" sx={{ borderRadius: 1 }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
          LOGO
        </Typography>

        {/* 데스크톱 메뉴: md 이상에서만 표시 */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
          {menuItems.map((name) => (
            <Button key={name} color="inherit" onClick={() => handleMenuClick(name)}>
              {name}
            </Button>
          ))}
        </Box>

        {/* 모바일 햄버거 메뉴: md 미만에서만 표시 */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton
            color="inherit"
            edge="end"
            aria-label="메뉴 열기"
            aria-controls={isMenuOpen ? 'nav-mobile-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={isMenuOpen ? 'true' : undefined}
            onClick={handleOpenMenu}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            id="nav-mobile-menu"
            anchorEl={anchorEl}
            open={isMenuOpen}
            onClose={handleCloseMenu}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            {menuItems.map((name) => (
              <MenuItem key={name} onClick={() => handleMenuClick(name)}>
                {name}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Section03Navigation
