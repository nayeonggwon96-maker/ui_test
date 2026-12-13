import { useState } from 'react'
import { Slider, Box, Stack, Typography } from '@mui/material'

// 슬라이더 아래에 표시할 구간 눈금 (0, 25, 50, 75, 100)
const marks = [0, 25, 50, 75, 100].map((value) => ({ value, label: String(value) }))

/**
 * 07. Slider 섹션
 * 0~100 범위의 슬라이더를 움직이면 현재 값이 실시간으로 표시됩니다.
 */
function Section07Slider() {
  const [value, setValue] = useState(30)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ alignItems: 'baseline', justifyContent: 'space-between' }}>
        <Typography id="volume-slider-label" color="text.secondary">
          볼륨
        </Typography>
        <Typography variant="h4" component="p" fontWeight={700} color="primary">
          {value}
          <Typography component="span" variant="body1" color="text.secondary">
            {' '}/ 100
          </Typography>
        </Typography>
      </Stack>

      {/* 양옆 여백: 0과 100 눈금 글자가 잘리지 않도록 */}
      <Box sx={{ px: 1 }}>
        <Slider
          aria-labelledby="volume-slider-label"
          value={value}
          onChange={handleChange}
          min={0}
          max={100}
          step={1}
          marks={marks}
          valueLabelDisplay="auto"
        />
      </Box>
    </Stack>
  )
}

export default Section07Slider
