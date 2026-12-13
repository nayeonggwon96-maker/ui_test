import { useState } from 'react'
import {
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Divider,
  IconButton,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import VerticalAlignTopIcon from '@mui/icons-material/VerticalAlignTop'
import TagIcon from '@mui/icons-material/Tag'
import AlignHorizontalLeftIcon from '@mui/icons-material/AlignHorizontalLeft'
import AlignHorizontalRightIcon from '@mui/icons-material/AlignHorizontalRight'

const DRAWER_WIDTH = 280

/**
 * 페이지에 있는 섹션(<section id="section-N">)을 찾아 링크 목록으로 만듭니다.
 * 섹션이 추가되어도 코드를 고칠 필요 없이 자동으로 목록에 반영됩니다.
 */
function collectSectionLinks() {
  return Array.from(document.querySelectorAll('section[id^="section-"]')).map((section) => ({
    id: section.id,
    number: section.id.replace('section-', ''),
    title: section.querySelector('h2')?.textContent ?? section.id,
  }))
}

/**
 * 14. Sidebar 섹션
 * 버튼으로 Drawer(사이드바)를 열고 닫으며, 왼쪽/오른쪽 위치를 고를 수 있습니다.
 * 사이드바 안의 링크를 누르면 해당 섹션으로 이동합니다.
 */
function Section14Sidebar() {
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState('left') // 'left' | 'right'
  const [links, setLinks] = useState([])
  // 사이드바가 완전히 닫힌 뒤 이동할 대상 (닫히는 중에는 스크롤이 잠겨 있기 때문)
  const [pendingTarget, setPendingTarget] = useState(null)

  const handleToggle = () => {
    if (!open) setLinks(collectSectionLinks()) // 열 때마다 최신 섹션 목록으로 갱신
    setOpen((prev) => !prev)
  }

  const handleClose = () => setOpen(false)

  const handleAnchorChange = (event, newAnchor) => {
    // 이미 선택된 버튼을 다시 누르면 null이 오므로 무시
    if (newAnchor) setAnchor(newAnchor)
  }

  const handleLinkClick = (event, targetId) => {
    event.preventDefault() // 기본 앵커 이동 대신 부드러운 스크롤 사용
    setPendingTarget(targetId)
    setOpen(false)
  }

  // Drawer 닫힘 애니메이션이 끝난 뒤 실행
  const handleExited = () => {
    if (!pendingTarget) return
    const targetId = pendingTarget
    setPendingTarget(null)
    // Drawer가 열기 버튼으로 포커스를 되돌린 다음에 스크롤하도록 한 프레임 미룸
    requestAnimationFrame(() => {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  }

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
      <Button
        variant="contained"
        startIcon={<MenuIcon />}
        onClick={handleToggle}
        aria-controls="sidebar-drawer"
        aria-expanded={open}
        sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}
      >
        사이드바 {open ? '닫기' : '열기'}
      </Button>

      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          위치
        </Typography>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={anchor}
          onChange={handleAnchorChange}
          aria-label="사이드바 위치"
        >
          <ToggleButton value="left" aria-label="왼쪽">
            <AlignHorizontalLeftIcon fontSize="small" sx={{ mr: 0.5 }} />
            왼쪽
          </ToggleButton>
          <ToggleButton value="right" aria-label="오른쪽">
            <AlignHorizontalRightIcon fontSize="small" sx={{ mr: 0.5 }} />
            오른쪽
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {/* temporary Drawer: 화면 위에 겹쳐 열리고, 배경 클릭·ESC로 닫힘 */}
      <Drawer
        id="sidebar-drawer"
        anchor={anchor}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: { sx: { width: DRAWER_WIDTH } },
          transition: { onExited: handleExited },
        }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
          <Typography variant="h6" fontWeight={700}>
            UI Test
          </Typography>
          <IconButton aria-label="사이드바 닫기" onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <Divider />

        <Box component="nav" aria-label="섹션 바로가기" sx={{ overflowY: 'auto' }}>
          <List>
            <ListItem disablePadding>
              <ListItemButton component="a" href="#" onClick={(event) => handleLinkClick(event, 'top')}>
                <ListItemIcon>
                  <VerticalAlignTopIcon />
                </ListItemIcon>
                <ListItemText primary="맨 위로" />
              </ListItemButton>
            </ListItem>
          </List>
          <Divider />

          <List subheader={<ListSubheader>섹션 바로가기</ListSubheader>}>
            {links.map((link) => (
              <ListItem key={link.id} disablePadding>
                <ListItemButton
                  component="a"
                  href={`#${link.id}`}
                  onClick={(event) => handleLinkClick(event, link.id)}
                >
                  <ListItemIcon>
                    <TagIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={link.title}
                    secondary={`Section ${link.number.padStart(2, '0')}`}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </Stack>
  )
}

export default Section14Sidebar
