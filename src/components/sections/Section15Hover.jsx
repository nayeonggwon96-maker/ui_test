import { useState } from 'react'
import { ButtonBase, Box, Grid, Typography } from '@mui/material'

// 마우스 호버와 키보드 포커스(Tab) 모두에 같은 효과를 적용하기 위한 선택자
const ACTIVE = '&:hover, &.Mui-focusVisible'

/**
 * 호버 효과 카드 목록
 * - sx: 해당 카드에만 적용할 스타일 (기본 상태 + ACTIVE 상태)
 */
const effects = [
  {
    id: 'color',
    emoji: '🎨',
    title: '색상 변화',
    description: '배경과 글자색이 바뀌어요',
    sx: {
      [ACTIVE]: {
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        '& .hover-desc': { color: 'inherit', opacity: 0.85 },
      },
    },
  },
  {
    id: 'scale',
    emoji: '🔍',
    title: '크기 변화',
    description: '카드가 살짝 커져요',
    sx: {
      [ACTIVE]: { transform: 'scale(1.08)' },
    },
  },
  {
    id: 'shadow',
    emoji: '☁️',
    title: '그림자 효과',
    description: '떠오르며 그림자가 깊어져요',
    sx: {
      [ACTIVE]: { transform: 'translateY(-8px)', boxShadow: 12 },
    },
  },
  {
    id: 'rotate',
    emoji: '🌀',
    title: '회전',
    description: '아이콘이 한 바퀴 돌아요',
    sx: {
      '& .hover-icon': { transition: 'transform 0.6s ease' },
      [ACTIVE]: { '& .hover-icon': { transform: 'rotate(360deg)' } },
    },
  },
  {
    id: 'border',
    emoji: '✨',
    title: '테두리 강조',
    description: '테두리가 빛나요',
    sx: {
      [ACTIVE]: {
        borderColor: 'secondary.main',
        boxShadow: (theme) => `0 0 0 4px ${theme.palette.secondary.main}33`,
      },
    },
  },
  {
    id: 'fill',
    emoji: '🌊',
    title: '배경 채우기',
    description: '아래에서 색이 차올라요',
    sx: {
      // ::before 가상 요소를 아래에서 위로 늘려 배경을 채움
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        bgcolor: 'success.light',
        transform: 'scaleY(0)',
        transformOrigin: 'bottom',
        transition: 'transform 0.35s ease',
        zIndex: 0,
      },
      // 글자는 배경 위로 (클릭 물결 효과 요소는 absolute 위치를 유지해야 하므로 제외)
      '& > :not(.MuiTouchRipple-root)': { position: 'relative', zIndex: 1 },
      [ACTIVE]: {
        color: 'common.white',
        '&::before': { transform: 'scaleY(1)' },
        '& .hover-desc': { color: 'inherit' },
      },
    },
  },
]

// 모든 카드에 공통으로 적용되는 기본 스타일
const baseCardSx = {
  width: '100%',
  height: '100%',
  minHeight: 150,
  p: 2,
  flexDirection: 'column',
  gap: 0.5,
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 2,
  border: '2px solid',
  borderColor: 'divider',
  bgcolor: 'background.paper',
  color: 'text.primary',
  transition: 'all 0.3s ease',
  // 움직임 줄이기 설정을 켠 사용자에게는 애니메이션을 끔
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '& .hover-icon, &::before': { transition: 'none' },
  },
}

/**
 * 15. Hover 섹션
 * ButtonBase로 만든 카드 6개에 서로 다른 호버 효과를 적용합니다.
 * 키보드 Tab으로 포커스했을 때도 같은 효과가 나타납니다.
 */
function Section15Hover() {
  const [activeId, setActiveId] = useState(null) // 지금 호버/포커스 중인 카드
  const activeEffect = effects.find((effect) => effect.id === activeId)

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        현재 효과:{' '}
        <Box component="strong" sx={{ color: activeEffect ? 'primary.main' : 'text.disabled' }}>
          {activeEffect ? activeEffect.title : '카드에 마우스를 올려 보세요'}
        </Box>
      </Typography>

      <Grid container spacing={2}>
        {effects.map((effect) => (
          <Grid key={effect.id} size={{ xs: 6, sm: 4 }}>
            <ButtonBase
              focusRipple
              onMouseEnter={() => setActiveId(effect.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(effect.id)}
              onBlur={() => setActiveId(null)}
              sx={[baseCardSx, effect.sx]}
            >
              <Box component="span" className="hover-icon" sx={{ fontSize: 36, display: 'inline-block' }}>
                {effect.emoji}
              </Box>
              <Typography component="span" fontWeight={600}>
                {effect.title}
              </Typography>
              <Typography component="span" variant="caption" color="text.secondary" className="hover-desc">
                {effect.description}
              </Typography>
            </ButtonBase>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default Section15Hover
