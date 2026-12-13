import { useState } from 'react'
import {
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormControlLabel,
  Stack,
  Box,
  Typography,
} from '@mui/material'

// 라디오 옵션 목록
const plans = [
  { value: 'basic', label: 'Basic', description: '월 9,900원 · 개인용' },
  { value: 'standard', label: 'Standard', description: '월 19,900원 · 소규모 팀' },
  { value: 'premium', label: 'Premium', description: '월 39,900원 · 기업용' },
]

/**
 * 06. Radio 섹션
 * RadioGroup으로 요금제 하나만 고를 수 있게 하고, 선택 결과를 표시합니다.
 */
function Section06Radio() {
  // RadioGroup은 하나의 값만 가지므로 문자열 하나로 관리
  const [selected, setSelected] = useState('standard')

  const handleChange = (event) => {
    setSelected(event.target.value)
  }

  const selectedPlan = plans.find((plan) => plan.value === selected)

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
      <FormControl sx={{ minWidth: 260 }}>
        <FormLabel id="plan-radio-label">요금제 선택</FormLabel>
        {/* 같은 RadioGroup 안의 Radio는 하나만 선택됩니다 */}
        <RadioGroup
          aria-labelledby="plan-radio-label"
          name="plan"
          value={selected}
          onChange={handleChange}
        >
          {plans.map((plan) => (
            <FormControlLabel
              key={plan.value}
              value={plan.value}
              control={<Radio />}
              label={
                <Box>
                  <Typography>{plan.label}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {plan.description}
                  </Typography>
                </Box>
              }
              sx={{ my: 0.5 }}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <Box sx={{ flex: 1 }}>
        <Typography variant="body2" color="text.secondary">
          선택된 옵션
        </Typography>
        <Typography variant="h6">{selectedPlan.label}</Typography>
        <Typography variant="body2" color="text.secondary">
          {selectedPlan.description} (value: {selectedPlan.value})
        </Typography>
      </Box>
    </Stack>
  )
}

export default Section06Radio
