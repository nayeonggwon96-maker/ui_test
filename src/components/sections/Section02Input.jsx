import { useState } from 'react'
import { TextField, Stack, Typography, Box } from '@mui/material'

// 표시할 TextField variant 목록
const variants = [
  { value: 'standard', label: 'Standard', placeholder: '밑줄 스타일 입력창' },
  { value: 'outlined', label: 'Outlined', placeholder: '테두리 스타일 입력창' },
  { value: 'filled', label: 'Filled', placeholder: '배경 채움 스타일 입력창' },
]

/**
 * 02. Input 섹션
 * variant 3종의 TextField를 보여주고, 입력값을 바로 아래에 실시간으로 표시합니다.
 */
function Section02Input() {
  // variant별 입력값을 하나의 객체로 관리: { standard: '', outlined: '', filled: '' }
  const [values, setValues] = useState(
    Object.fromEntries(variants.map((v) => [v.value, ''])),
  )

  const handleChange = (variant) => (event) => {
    setValues((prev) => ({ ...prev, [variant]: event.target.value }))
  }

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
      {variants.map((variant) => (
        <Box key={variant.value} sx={{ flex: 1, minWidth: 0 }}>
          <TextField
            fullWidth
            variant={variant.value}
            label={variant.label}
            placeholder={variant.placeholder}
            value={values[variant.value]}
            onChange={handleChange(variant.value)}
            // label을 항상 위로 올려서 placeholder가 처음부터 보이도록 설정
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Typography
            variant="body2"
            color={values[variant.value] ? 'text.primary' : 'text.disabled'}
            sx={{ mt: 1, wordBreak: 'break-all' }}
          >
            입력값: {values[variant.value] || '(비어 있음)'}
          </Typography>
        </Box>
      ))}
    </Stack>
  )
}

export default Section02Input
