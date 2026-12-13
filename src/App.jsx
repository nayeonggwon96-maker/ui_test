import { Container, Typography, Box } from '@mui/material'
import SectionWrapper from './components/sections/SectionWrapper'
import { sections } from './components/sections'
import './styles/layout.css'

function App() {
  return (
    <Container maxWidth="md">
      <Box component="header" className="page-header">
        <Typography variant="h3" component="h1" fontWeight={700}>
          UI Test
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          MUI 기반 UI 요소 16종 테스트 페이지
        </Typography>
      </Box>

      <Box component="main" className="section-list">
        {sections.length === 0 ? (
          <Typography color="text.secondary">
            아직 추가된 섹션이 없습니다. src/components/sections/index.js 에 섹션을 추가해 주세요.
          </Typography>
        ) : (
          sections.map(({ id, title, description, component: Section }) => (
            <SectionWrapper key={id} number={id} title={title} description={description}>
              <Section />
            </SectionWrapper>
          ))
        )}
      </Box>
    </Container>
  )
}

export default App
