import { useState } from 'react'
import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Box,
  Stack,
  Typography,
  Divider,
  Chip,
} from '@mui/material'

// 체크박스 항목 목록
const items = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
]

/**
 * 05. Checkbox 섹션
 * 여러 항목을 체크하고, 전체 선택/해제와 선택 개수를 실시간으로 보여줍니다.
 */
function Section05Checkbox() {
  // 체크된 항목의 value를 배열로 관리 (예: ['react', 'vue'])
  const [checked, setChecked] = useState([])

  const checkedCount = checked.length
  const isAllChecked = checkedCount === items.length
  // 일부만 체크된 상태 → 전체 선택 체크박스에 '-' 표시
  const isIndeterminate = checkedCount > 0 && !isAllChecked

  // 전체 선택 / 해제
  const handleToggleAll = (event) => {
    setChecked(event.target.checked ? items.map((item) => item.value) : [])
  }

  // 개별 항목 토글
  const handleToggle = (value) => (event) => {
    setChecked((prev) =>
      event.target.checked ? [...prev, value] : prev.filter((v) => v !== value),
    )
  }

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
      <Box sx={{ minWidth: 220 }}>
        <FormControlLabel
          label={<Typography fontWeight={600}>전체 선택</Typography>}
          control={
            <Checkbox
              checked={isAllChecked}
              indeterminate={isIndeterminate}
              onChange={handleToggleAll}
            />
          }
        />
        <Divider sx={{ my: 1 }} />
        {/* 개별 항목은 들여쓰기해서 전체 선택의 하위임을 표현 */}
        <FormGroup sx={{ pl: 3 }}>
          {items.map((item) => (
            <FormControlLabel
              key={item.value}
              label={item.label}
              control={
                <Checkbox
                  checked={checked.includes(item.value)}
                  onChange={handleToggle(item.value)}
                />
              }
            />
          ))}
        </FormGroup>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Typography variant="body2" color="text.secondary">
          선택된 항목
        </Typography>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {checkedCount} / {items.length}개 선택됨
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {checkedCount === 0 ? (
            <Typography variant="body2" color="text.disabled">
              선택된 항목이 없습니다
            </Typography>
          ) : (
            // 원래 목록 순서대로 표시
            items
              .filter((item) => checked.includes(item.value))
              .map((item) => (
                <Chip key={item.value} label={item.label} color="primary" size="small" />
              ))
          )}
        </Stack>
      </Box>
    </Stack>
  )
}

export default Section05Checkbox
