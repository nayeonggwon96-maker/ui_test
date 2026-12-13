import { createTheme } from '@mui/material/styles'

/**
 * 앱 전역 MUI 테마
 * 색상·글꼴·모서리 둥글기 등을 여기서 한 번에 관리합니다.
 */
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
    secondary: { main: '#9c27b0' },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: ['Roboto', 'Pretendard', 'Apple SD Gothic Neo', 'sans-serif'].join(','),
  },
  shape: {
    borderRadius: 8,
  },
})

export default theme
