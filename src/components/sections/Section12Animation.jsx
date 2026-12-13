import { useState } from 'react'
import {
  Box,
  Button,
  Fade,
  Grow,
  Slide,
  Grid,
  Paper,
  Stack,
  Typography,
  Divider,
} from '@mui/material'
import '../../styles/animation.css'

// 애니메이션 대상이 되는 공통 상자 스타일
const targetBoxSx = {
  width: 72,
  height: 72,
  borderRadius: 2,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 32,
  color: 'common.white',
}

// 무대(애니메이션이 재생되는 영역) 스타일
const stageSx = {
  height: 120,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: 'background.default',
  borderRadius: 1,
  overflow: 'hidden', // Slide가 영역 밖에서 들어오는 부분은 가림
}

// CSS 키프레임 애니메이션 목록 (className은 styles/animation.css에 정의)
const cssAnimations = [
  { className: 'anim-bounce', label: 'Bounce' },
  { className: 'anim-spin', label: 'Spin' },
  { className: 'anim-shake', label: 'Shake' },
  { className: 'anim-pulse', label: 'Pulse' },
]

/** MUI 트랜지션 하나를 보여주는 카드 */
function TransitionCard({ title, description, action, children }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
      <Typography fontWeight={600}>{title}</Typography>
      <Typography variant="caption" color="text.secondary">
        {description}
      </Typography>
      {children}
      {action}
    </Paper>
  )
}

/**
 * 12. Animation 섹션
 * 1) MUI 트랜지션: Fade · Grow · Slide
 * 2) CSS 키프레임 애니메이션: Bounce · Spin · Shake · Pulse
 * 3) 조합: MUI Slide로 등장 + CSS glow 애니메이션 반복
 */
function Section12Animation() {
  // MUI 트랜지션 표시 여부
  const [show, setShow] = useState({ fade: true, grow: true, slide: true, combo: false })
  const toggle = (key) => setShow((prev) => ({ ...prev, [key]: !prev[key] }))

  // CSS 애니메이션: 같은 버튼을 다시 눌러도 재생되도록 key를 바꿔서 요소를 새로 그림
  const [cssAnim, setCssAnim] = useState({ className: '', playCount: 0 })
  const playCss = (className) =>
    setCssAnim((prev) => ({ className, playCount: prev.playCount + 1 }))

  // Slide가 무대 영역 기준으로 움직이도록 무대 DOM을 container로 지정
  // (callback ref + state: DOM이 생긴 뒤 다시 렌더링되어 Slide에 전달됨)
  const [slideStage, setSlideStage] = useState(null)
  const [comboStage, setComboStage] = useState(null)

  const toggleButton = (key) => (
    <Button fullWidth size="small" variant="outlined" sx={{ mt: 1 }} onClick={() => toggle(key)}>
      {show[key] ? '숨기기' : '보이기'}
    </Button>
  )

  return (
    <Stack spacing={3}>
      {/* ── 1. MUI 트랜지션 ── */}
      <Box>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          MUI 트랜지션
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <TransitionCard title="Fade" description="투명도가 서서히 변함" action={toggleButton('fade')}>
              <Box sx={{ ...stageSx, mt: 1 }}>
                <Fade in={show.fade} timeout={600}>
                  <Box sx={{ ...targetBoxSx, bgcolor: 'primary.main' }}>🌙</Box>
                </Fade>
              </Box>
            </TransitionCard>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <TransitionCard title="Grow" description="중심에서 커지며 나타남" action={toggleButton('grow')}>
              <Box sx={{ ...stageSx, mt: 1 }}>
                <Grow in={show.grow} timeout={600}>
                  <Box sx={{ ...targetBoxSx, bgcolor: 'secondary.main' }}>🌱</Box>
                </Grow>
              </Box>
            </TransitionCard>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <TransitionCard title="Slide" description="왼쪽에서 미끄러져 들어옴" action={toggleButton('slide')}>
              <Box ref={setSlideStage} sx={{ ...stageSx, mt: 1 }}>
                <Slide in={show.slide} direction="right" container={slideStage} timeout={500}>
                  <Box sx={{ ...targetBoxSx, bgcolor: 'success.main' }}>🚀</Box>
                </Slide>
              </Box>
            </TransitionCard>
          </Grid>
        </Grid>
      </Box>

      <Divider />

      {/* ── 2. CSS 키프레임 애니메이션 ── */}
      <Box>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          CSS 애니메이션 (@keyframes)
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: 'center' }}>
          <Box sx={{ ...stageSx, width: { xs: '100%', sm: 200 }, flexShrink: 0 }}>
            <Box
              key={cssAnim.playCount}
              className={cssAnim.className}
              sx={{ ...targetBoxSx, bgcolor: 'warning.main' }}
            >
              ⭐
            </Box>
          </Box>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {cssAnimations.map((anim) => (
              <Button key={anim.className} variant="contained" color="warning" onClick={() => playCss(anim.className)}>
                {anim.label}
              </Button>
            ))}
          </Stack>
        </Stack>
      </Box>

      <Divider />

      {/* ── 3. MUI 트랜지션 + CSS 애니메이션 조합 ── */}
      <Box>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          조합: Slide(등장) + CSS glow(반복)
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: 'center' }}>
          <Box ref={setComboStage} sx={{ ...stageSx, width: { xs: '100%', sm: 200 }, flexShrink: 0 }}>
            <Slide in={show.combo} direction="up" container={comboStage} timeout={500}>
              {/* Slide가 바깥 Box의 transform을 쓰므로, CSS 애니메이션은 안쪽 Box에 적용 */}
              <Box>
                <Box className="anim-glow" sx={{ ...targetBoxSx, bgcolor: 'primary.main', borderRadius: '50%' }}>
                  🔔
                </Box>
              </Box>
            </Slide>
          </Box>
          <Button variant="contained" onClick={() => toggle('combo')}>
            {show.combo ? '알림 숨기기' : '알림 등장'}
          </Button>
        </Stack>
      </Box>
    </Stack>
  )
}

export default Section12Animation
