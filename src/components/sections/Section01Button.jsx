import { Button, Stack, Typography, Box } from '@mui/material'

// 표시할 variant(모양)와 color(색상) 목록
const variants = [
  { value: 'contained', label: 'Contained' },
  { value: 'outlined', label: 'Outlined' },
  { value: 'text', label: 'Text' },
]

const colors = [
  { value: 'primary', label: 'Primary' },
  { value: 'secondary', label: 'Secondary' },
  { value: 'error', label: 'Error' },
]

/**
 * 01. Button 섹션
 * variant 3종 × color 3종 = 9개의 버튼을 줄 단위로 보여줍니다.
 */
function Section01Button() {
  const handleClick = (variant, color) => {
    alert(`${variant} / ${color} 버튼을 클릭했습니다!`)
  }

  return (
    <Stack spacing={3}>
      {variants.map((variant) => (
        <Box key={variant.value}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            {variant.label}
          </Typography>
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {colors.map((color) => (
              <Button
                key={color.value}
                variant={variant.value}
                color={color.value}
                onClick={() => handleClick(variant.label, color.label)}
              >
                {color.label}
              </Button>
            ))}
          </Stack>
        </Box>
      ))}
    </Stack>
  )
}

export default Section01Button
