import { useState } from 'react'
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Typography,
  Paper,
} from '@mui/material'

// 드롭다운 옵션 목록 (value: 내부 값, label: 화면에 보이는 이름)
const fruitOptions = [
  { value: 'apple', label: '🍎 사과' },
  { value: 'banana', label: '🍌 바나나' },
  { value: 'grape', label: '🍇 포도' },
  { value: 'orange', label: '🍊 오렌지' },
  { value: 'strawberry', label: '🍓 딸기' },
  { value: 'watermelon', label: '🍉 수박' },
]

/**
 * 04. Dropdown 섹션
 * Select + MenuItem으로 과일 하나를 고르고, 선택 결과를 실시간으로 표시합니다.
 */
function Section04Dropdown() {
  const [selected, setSelected] = useState('')

  const handleChange = (event) => {
    setSelected(event.target.value)
  }

  // 선택된 value에 해당하는 옵션 객체 찾기
  const selectedOption = fruitOptions.find((option) => option.value === selected)

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: { sm: 'center' } }}>
      {/* InputLabel과 Select를 FormControl로 묶어야 label이 올바르게 연결됩니다 */}
      <FormControl sx={{ minWidth: 220 }}>
        <InputLabel id="fruit-select-label">좋아하는 과일</InputLabel>
        <Select
          labelId="fruit-select-label"
          id="fruit-select"
          value={selected}
          label="좋아하는 과일"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>선택 안 함</em>
          </MenuItem>
          {fruitOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Paper variant="outlined" sx={{ flex: 1, px: 2, py: 1.5, bgcolor: 'background.default' }}>
        <Typography variant="body2" color="text.secondary">
          선택된 값
        </Typography>
        {selectedOption ? (
          <Typography variant="h6">
            {selectedOption.label}{' '}
            <Typography component="span" variant="body2" color="text.secondary">
              (value: {selectedOption.value})
            </Typography>
          </Typography>
        ) : (
          <Typography variant="h6" color="text.disabled">
            아직 선택하지 않았습니다
          </Typography>
        )}
      </Paper>
    </Stack>
  )
}

export default Section04Dropdown
