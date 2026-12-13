import { Fragment, useRef, useState } from 'react'
import {
  Box,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Divider,
  Fab,
  Zoom,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

// 스크롤을 확인하기 위한 많은 콘텐츠 (30개)
const notices = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  title: `공지사항 ${index + 1}번`,
  date: `2026-11-${String(30 - (index % 30)).padStart(2, '0')}`,
}))

// 이 위치(px) 이상 내려가면 Top 버튼 표시
const SHOW_TOP_BUTTON_AT = 100

/**
 * 11. Scroll 섹션
 * 높이 300px로 고정된 영역 안에서만 스크롤되며,
 * 어느 정도 내려가면 오른쪽 아래에 Top 버튼이 나타납니다.
 */
function Section11Scroll() {
  const containerRef = useRef(null) // 스크롤 컨테이너 DOM에 접근하기 위한 ref
  const [scrollTop, setScrollTop] = useState(0)
  const [progress, setProgress] = useState(0) // 스크롤 진행률 (0~100)

  const handleScroll = (event) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
    const maxScroll = scrollHeight - clientHeight
    setScrollTop(scrollTop)
    setProgress(maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0)
  }

  const handleScrollToTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showTopButton = scrollTop > SHOW_TOP_BUTTON_AT

  return (
    <Stack spacing={1}>
      <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
        <Typography variant="body2" color="text.secondary">
          스크롤 위치: {Math.round(scrollTop)}px
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {Math.round(progress)}%
        </Typography>
      </Stack>

      {/* 스크롤 진행률 표시줄 */}
      <LinearProgress variant="determinate" value={progress} sx={{ borderRadius: 1 }} />

      {/* position: relative → Top 버튼을 이 영역 기준으로 배치하기 위함 */}
      <Box sx={{ position: 'relative' }}>
        <Paper
          ref={containerRef}
          variant="outlined"
          onScroll={handleScroll}
          tabIndex={0} // 키보드(↑↓, PageUp/Down)로도 스크롤할 수 있도록
          aria-label="공지사항 목록 스크롤 영역"
          sx={{
            height: 300, // 고정 높이
            overflowY: 'auto', // 내용이 넘치면 세로 스크롤
          }}
        >
          <List disablePadding>
            {notices.map((notice, index) => (
              <Fragment key={notice.id}>
                {index > 0 && <Divider component="li" />}
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.light', fontSize: 14 }}>{notice.id}</Avatar>
                  </ListItemAvatar>
                  <ListItemText primary={notice.title} secondary={notice.date} />
                </ListItem>
              </Fragment>
            ))}
          </List>
        </Paper>

        {/* Zoom: 버튼이 나타나고 사라질 때 확대/축소 애니메이션 */}
        <Zoom in={showTopButton}>
          <Fab
            color="primary"
            size="small"
            aria-label="맨 위로 이동"
            onClick={handleScrollToTop}
            sx={{ position: 'absolute', right: 16, bottom: 16 }}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        </Zoom>
      </Box>
    </Stack>
  )
}

export default Section11Scroll
