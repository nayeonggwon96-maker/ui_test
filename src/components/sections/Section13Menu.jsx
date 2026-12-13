import { useState } from 'react'
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import ContentCutIcon from '@mui/icons-material/ContentCut'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import ContentPasteIcon from '@mui/icons-material/ContentPaste'
import EditIcon from '@mui/icons-material/Edit'
import ShareIcon from '@mui/icons-material/Share'
import DeleteIcon from '@mui/icons-material/Delete'

// 메뉴 아이템 목록
// dividerBefore: 이 아이템 앞에 구분선 표시 / danger: 위험한 동작(빨간색)
const menuItems = [
  { value: 'cut', label: '잘라내기', icon: ContentCutIcon, shortcut: '⌘X' },
  { value: 'copy', label: '복사', icon: ContentCopyIcon, shortcut: '⌘C' },
  { value: 'paste', label: '붙여넣기', icon: ContentPasteIcon, shortcut: '⌘V' },
  { value: 'rename', label: '이름 바꾸기', icon: EditIcon, dividerBefore: true },
  { value: 'share', label: '공유', icon: ShareIcon },
  { value: 'delete', label: '삭제', icon: DeleteIcon, dividerBefore: true, danger: true },
]

/**
 * 13. Menu 섹션
 * 버튼을 누르면 아이콘이 포함된 메뉴가 열리고, 선택한 메뉴가 화면에 표시됩니다.
 */
function Section13Menu() {
  const [anchorEl, setAnchorEl] = useState(null) // 메뉴가 붙을 버튼 (null이면 닫힘)
  const [selected, setSelected] = useState(null) // 마지막으로 선택한 메뉴의 value
  const isOpen = Boolean(anchorEl)

  const handleOpen = (event) => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const handleSelect = (value) => {
    setSelected(value)
    handleClose()
  }

  const selectedItem = menuItems.find((item) => item.value === selected)
  const SelectedIcon = selectedItem?.icon

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: { sm: 'center' } }}>
      <Button
        id="edit-menu-button"
        variant="contained"
        endIcon={<KeyboardArrowDownIcon />}
        aria-controls={isOpen ? 'edit-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={isOpen ? 'true' : undefined}
        onClick={handleOpen}
        sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}
      >
        편집 메뉴
      </Button>

      <Menu
        id="edit-menu"
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
        slotProps={{
          list: { 'aria-labelledby': 'edit-menu-button', dense: true },
          paper: { sx: { width: 220 } },
        }}
      >
        {/* Menu는 Fragment 자식을 지원하지 않으므로 flatMap으로 [구분선, 아이템]을 평평한 배열로 만듦 */}
        {menuItems.flatMap((item) => {
          const Icon = item.icon
          const color = item.danger ? 'error.main' : undefined
          const menuItem = (
            <MenuItem
              key={item.value}
              selected={item.value === selected}
              onClick={() => handleSelect(item.value)}
            >
              <ListItemIcon sx={{ color }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText sx={{ color }}>{item.label}</ListItemText>
              {item.shortcut && (
                <Typography variant="body2" color="text.secondary">
                  {item.shortcut}
                </Typography>
              )}
            </MenuItem>
          )
          return item.dividerBefore
            ? [<Divider key={`${item.value}-divider`} />, menuItem]
            : [menuItem]
        })}
      </Menu>

      <Paper variant="outlined" sx={{ flex: 1, px: 2, py: 1.5, bgcolor: 'background.default' }}>
        <Typography variant="body2" color="text.secondary">
          선택된 메뉴
        </Typography>
        {selectedItem ? (
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <SelectedIcon color={selectedItem.danger ? 'error' : 'primary'} />
            <Typography variant="h6">{selectedItem.label}</Typography>
          </Stack>
        ) : (
          <Typography variant="h6" color="text.disabled">
            아직 선택하지 않았습니다
          </Typography>
        )}
      </Paper>
    </Stack>
  )
}

export default Section13Menu
