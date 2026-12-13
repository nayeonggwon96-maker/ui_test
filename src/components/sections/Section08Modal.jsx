import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

// 모달이 어떻게 닫혔는지 화면에 보여주기 위한 문구
const resultMessages = {
  confirm: '✅ 확인 버튼을 눌렀습니다',
  cancel: '↩️ 취소 버튼을 눌렀습니다',
  closeButton: '✖️ 닫기(X) 버튼으로 닫았습니다',
  backdropClick: '🖱️ 배경을 클릭해서 닫았습니다',
  escapeKeyDown: '⌨️ ESC 키로 닫았습니다',
}

/**
 * 08. Modal 섹션
 * 버튼을 누르면 Dialog가 열리고, 확인/취소/X 버튼·배경 클릭·ESC 키로 닫을 수 있습니다.
 */
function Section08Modal() {
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState(null)

  const handleOpen = () => setOpen(true)

  // reason: 어떤 방법으로 닫혔는지 (confirm, cancel, closeButton, backdropClick, escapeKeyDown)
  const handleClose = (reason) => {
    setOpen(false)
    setResult(reason)
  }

  return (
    <Stack direction="row" spacing={3} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="contained" onClick={handleOpen}>
        모달 열기
      </Button>

      <Typography color={result ? 'text.primary' : 'text.disabled'}>
        {result ? resultMessages[result] : '아직 모달을 열지 않았습니다'}
      </Typography>

      <Dialog
        open={open}
        // 배경 클릭 / ESC 키로 닫힐 때 MUI가 reason을 함께 전달해 줍니다
        onClose={(event, reason) => handleClose(reason)}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle id="modal-title" sx={{ pr: 6 }}>
          변경 사항 저장
        </DialogTitle>

        {/* 오른쪽 위 닫기(X) 버튼 */}
        <IconButton
          aria-label="닫기"
          onClick={() => handleClose('closeButton')}
          sx={{ position: 'absolute', right: 8, top: 8, color: 'grey.500' }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent>
          <DialogContentText id="modal-description">
            작성 중인 내용을 저장하시겠습니까?
            <br />
            저장하지 않으면 변경 사항이 사라집니다.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => handleClose('cancel')}>취소</Button>
          <Button variant="contained" onClick={() => handleClose('confirm')} autoFocus>
            확인
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}

export default Section08Modal
