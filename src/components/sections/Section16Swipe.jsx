import { useState } from 'react'
import { useSwipeable } from 'react-swipeable'
import { Box, IconButton, Stack, Typography } from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

// 슬라이드 목록
// 외부 이미지 없이도 동작하도록 그라데이션 + 이모지로 이미지를 표현합니다.
const slides = [
  { id: 1, emoji: '🏔️', title: '산', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 2, emoji: '🏖️', title: '바다', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: 3, emoji: '🌅', title: '노을', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: 4, emoji: '🌲', title: '숲', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { id: 5, emoji: '🌌', title: '밤하늘', gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
]

const directionLabels = { Left: '← 왼쪽', Right: '→ 오른쪽' }

/**
 * 16. Swipe 섹션
 * react-swipeable로 터치/마우스 좌우 스와이프를 감지해 이미지를 넘깁니다.
 * 이전/다음 버튼, 점(인디케이터), 키보드 ← → 로도 이동할 수 있습니다.
 */
function Section16Swipe() {
  const [index, setIndex] = useState(0) // 현재 슬라이드 번호 (0부터 시작)
  const [dragOffset, setDragOffset] = useState(0) // 끌고 있는 동안 손가락을 따라 움직인 거리(px)
  const [lastSwipe, setLastSwipe] = useState(null) // 마지막으로 감지한 스와이프 방향

  const isFirst = index === 0
  const isLast = index === slides.length - 1

  // 범위를 벗어나지 않도록 0 ~ (개수-1) 사이로 제한
  const goTo = (nextIndex) => setIndex(Math.max(0, Math.min(slides.length - 1, nextIndex)))
  const goPrev = () => goTo(index - 1)
  const goNext = () => goTo(index + 1)

  const swipeHandlers = useSwipeable({
    // 끄는 중: 첫/마지막 장에서 바깥쪽으로 끌면 1/3만 움직여 '끝'이라는 느낌을 줌
    onSwiping: ({ deltaX }) => {
      const atEdge = (isFirst && deltaX > 0) || (isLast && deltaX < 0)
      setDragOffset(atEdge ? deltaX / 3 : deltaX)
    },
    // 왼쪽으로 밀면 다음, 오른쪽으로 밀면 이전 슬라이드
    onSwipedLeft: () => {
      setLastSwipe('Left')
      goNext()
    },
    onSwipedRight: () => {
      setLastSwipe('Right')
      goPrev()
    },
    // 스와이프가 끝나면(짧게 끌다 놓은 경우 포함) 제자리로
    onSwiped: () => setDragOffset(0),
    onTouchEndOrOnMouseUp: () => setDragOffset(0),
    delta: 40, // 40px 이상 움직여야 스와이프로 인정
    trackMouse: true, // 마우스 드래그도 스와이프로 처리
    preventScrollOnSwipe: true, // 좌우로 미는 동안 페이지가 세로로 스크롤되지 않도록
  })

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') goPrev()
    if (event.key === 'ArrowRight') goNext()
  }

  const isDragging = dragOffset !== 0

  return (
    <Stack spacing={2}>
      {/* ── 슬라이드 영역 ── */}
      <Box
        {...swipeHandlers}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="이미지 슬라이드 (← → 키로 이동)"
        onKeyDown={handleKeyDown}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 2,
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          touchAction: 'pan-y', // 세로 스크롤은 브라우저에 맡기고 가로 제스처만 처리
          '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 2 },
        }}
      >
        {/* 슬라이드를 가로로 나란히 놓고, 현재 번호만큼 왼쪽으로 이동 */}
        <Box
          sx={{
            display: 'flex',
            transform: `translateX(calc(${-index * 100}% + ${dragOffset}px))`,
            // 끄는 동안에는 손가락을 바로 따라가고, 놓으면 부드럽게 자리 잡음
            transition: isDragging ? 'none' : 'transform 0.35s ease',
          }}
        >
          {slides.map((slide, slideIndex) => (
            <Box
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} / ${slides.length}: ${slide.title}`}
              aria-hidden={slideIndex !== index}
              sx={{
                flex: '0 0 100%',
                height: { xs: 200, sm: 260 },
                background: slide.gradient,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'common.white',
              }}
            >
              <Box sx={{ fontSize: { xs: 64, sm: 80 }, lineHeight: 1 }}>{slide.emoji}</Box>
              <Typography variant="h5" fontWeight={700} sx={{ mt: 1, textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                {slide.title}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* 오른쪽 위: 현재 슬라이드 번호 */}
        <Box
          aria-live="polite"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            px: 1.5,
            py: 0.5,
            borderRadius: 4,
            bgcolor: 'rgba(0, 0, 0, 0.45)',
            color: 'common.white',
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {index + 1} / {slides.length}
        </Box>
      </Box>

      {/* ── 이전/다음 버튼 + 인디케이터 ── */}
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton aria-label="이전 슬라이드" onClick={goPrev} disabled={isFirst}>
          <ChevronLeftIcon />
        </IconButton>

        <Stack direction="row" spacing={1}>
          {slides.map((slide, slideIndex) => (
            <Box
              key={slide.id}
              component="button"
              type="button"
              aria-label={`${slideIndex + 1}번 슬라이드로 이동`}
              aria-current={slideIndex === index ? 'true' : undefined}
              onClick={() => goTo(slideIndex)}
              sx={{
                width: slideIndex === index ? 24 : 10,
                height: 10,
                p: 0,
                border: 'none',
                borderRadius: 5,
                cursor: 'pointer',
                bgcolor: slideIndex === index ? 'primary.main' : 'action.disabled',
                transition: 'width 0.3s, background-color 0.3s',
              }}
            />
          ))}
        </Stack>

        <IconButton aria-label="다음 슬라이드" onClick={goNext} disabled={isLast}>
          <ChevronRightIcon />
        </IconButton>
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
        현재 슬라이드: <strong>{index + 1}번 ({slides[index].title})</strong>
        {' · '}
        마지막 스와이프: <strong>{lastSwipe ? directionLabels[lastSwipe] : '없음'}</strong>
      </Typography>
    </Stack>
  )
}

export default Section16Swipe
