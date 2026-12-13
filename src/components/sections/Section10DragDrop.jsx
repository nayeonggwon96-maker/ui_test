import { useState } from 'react'
import { Paper, Stack, Typography, Chip } from '@mui/material'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'

// 드롭 영역 목록
const zones = [
  { id: 'todo', title: '📋 할 일' },
  { id: 'done', title: '✅ 완료' },
]

// 처음 아이템 목록 (zone: 현재 속한 영역)
const initialItems = [
  { id: 'item-1', label: '기획서 작성', zone: 'todo' },
  { id: 'item-2', label: '디자인 시안 검토', zone: 'todo' },
  { id: 'item-3', label: 'API 연동', zone: 'todo' },
  { id: 'item-4', label: '테스트 코드 작성', zone: 'todo' },
]

/**
 * 10. Drag & Drop 섹션
 * HTML5 Drag and Drop API로 아이템을 다른 영역으로 옮깁니다.
 * - 드래그 중인 아이템: 반투명 + 점선 테두리
 * - 아이템을 올려놓은 영역: 파란 배경 + 테두리 강조
 */
function Section10DragDrop() {
  const [items, setItems] = useState(initialItems)
  const [draggingId, setDraggingId] = useState(null) // 지금 끌고 있는 아이템
  const [overZone, setOverZone] = useState(null) // 아이템을 올려놓은 영역

  // ── 아이템(드래그하는 쪽) 이벤트 ──
  const handleDragStart = (event, itemId) => {
    // 어떤 아이템을 끌고 있는지 dataTransfer에 저장
    event.dataTransfer.setData('text/plain', itemId)
    event.dataTransfer.effectAllowed = 'move'
    setDraggingId(itemId)
  }

  const handleDragEnd = () => {
    // 드롭 성공/실패와 관계없이 드래그가 끝나면 표시 초기화
    setDraggingId(null)
    setOverZone(null)
  }

  // ── 드롭 영역(받는 쪽) 이벤트 ──
  const handleDragOver = (event, zoneId) => {
    // 기본 동작을 막아야 이 영역에 드롭할 수 있습니다
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (overZone !== zoneId) setOverZone(zoneId)
  }

  const handleDragLeave = (event) => {
    // 영역 안의 자식 요소로 이동할 때는 무시 (깜빡임 방지)
    if (event.currentTarget.contains(event.relatedTarget)) return
    setOverZone(null)
  }

  const handleDrop = (event, zoneId) => {
    event.preventDefault()
    const itemId = event.dataTransfer.getData('text/plain')
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, zone: zoneId } : item)),
    )
    setOverZone(null)
    setDraggingId(null)
  }

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      {zones.map((zone) => {
        const zoneItems = items.filter((item) => item.zone === zone.id)
        const isOver = overZone === zone.id

        return (
          <Paper
            key={zone.id}
            variant="outlined"
            onDragOver={(event) => handleDragOver(event, zone.id)}
            onDragLeave={handleDragLeave}
            onDrop={(event) => handleDrop(event, zone.id)}
            sx={{
              flex: 1,
              p: 2,
              minHeight: 240,
              borderWidth: 2,
              borderStyle: 'dashed',
              borderColor: isOver ? 'primary.main' : 'divider',
              bgcolor: isOver ? 'action.hover' : 'background.default',
              transition: 'background-color 0.2s, border-color 0.2s',
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
              <Typography fontWeight={600}>{zone.title}</Typography>
              <Chip label={zoneItems.length} size="small" />
            </Stack>

            <Stack spacing={1}>
              {zoneItems.map((item) => {
                const isDragging = draggingId === item.id
                return (
                  <Paper
                    key={item.id}
                    draggable
                    onDragStart={(event) => handleDragStart(event, item.id)}
                    onDragEnd={handleDragEnd}
                    elevation={isDragging ? 0 : 1}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 1.5,
                      py: 1,
                      cursor: 'grab',
                      userSelect: 'none',
                      border: '1px solid',
                      borderColor: isDragging ? 'primary.main' : 'transparent',
                      borderStyle: isDragging ? 'dashed' : 'solid',
                      opacity: isDragging ? 0.4 : 1,
                      transition: 'opacity 0.2s, box-shadow 0.2s',
                      '&:hover': { boxShadow: 3 },
                      '&:active': { cursor: 'grabbing' },
                    }}
                  >
                    <DragIndicatorIcon fontSize="small" color="action" />
                    <Typography variant="body2">{item.label}</Typography>
                  </Paper>
                )
              })}

              {zoneItems.length === 0 && (
                <Typography variant="body2" color="text.disabled" sx={{ textAlign: 'center', py: 4 }}>
                  여기로 끌어다 놓으세요
                </Typography>
              )}
            </Stack>
          </Paper>
        )
      })}
    </Stack>
  )
}

export default Section10DragDrop
