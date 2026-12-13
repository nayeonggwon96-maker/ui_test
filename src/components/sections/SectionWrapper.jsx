import { Paper, Typography, Box, Divider } from '@mui/material'

/**
 * 모든 섹션이 공통으로 사용하는 틀
 * - number: 섹션 번호 (1 ~ 16)
 * - title: 섹션 제목
 * - description: 섹션 설명 (선택)
 * - children: 섹션 안에 들어갈 실제 UI 요소
 */
function SectionWrapper({ number, title, description, children }) {
  return (
    <Paper component="section" id={`section-${number}`} elevation={1} sx={{ p: { xs: 2, sm: 4 } }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="overline" color="primary">
          Section {String(number).padStart(2, '0')}
        </Typography>
        <Typography variant="h5" component="h2" fontWeight={600}>
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        )}
      </Box>
      <Divider sx={{ mb: 3 }} />
      <Box>{children}</Box>
    </Paper>
  )
}

export default SectionWrapper
