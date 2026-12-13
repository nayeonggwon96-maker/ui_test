/**
 * 섹션 목록 (화면에 표시되는 순서대로)
 *
 * 새 섹션 추가 방법:
 *   1. src/components/sections/ 에 섹션 컴포넌트 생성 (예: Section02Xxx.jsx)
 *   2. 아래에서 import 후 sections 배열에 객체 하나 추가
 */
import Section01Button from './Section01Button'
import Section02Input from './Section02Input'
import Section03Navigation from './Section03Navigation'
import Section04Dropdown from './Section04Dropdown'
import Section05Checkbox from './Section05Checkbox'
import Section06Radio from './Section06Radio'
import Section07Slider from './Section07Slider'
import Section08Modal from './Section08Modal'
import Section09Card from './Section09Card'
import Section10DragDrop from './Section10DragDrop'
import Section11Scroll from './Section11Scroll'
import Section12Animation from './Section12Animation'
import Section13Menu from './Section13Menu'
import Section14Sidebar from './Section14Sidebar'
import Section15Hover from './Section15Hover'
import Section16Swipe from './Section16Swipe'
import Section17FlexNavigation from './Section17FlexNavigation'

export const sections = [
  {
    id: 1,
    title: 'Button',
    description: 'variant(contained · outlined · text)와 color(primary · secondary · error) 조합. 클릭하면 알림창이 표시됩니다.',
    component: Section01Button,
  },
  {
    id: 2,
    title: 'Input',
    description: 'TextField variant(standard · outlined · filled)별 label과 placeholder. 입력값이 실시간으로 표시됩니다.',
    component: Section02Input,
  },
  {
    id: 3,
    title: 'Navigation',
    description: 'AppBar + Toolbar 네비게이션. 메뉴 클릭 시 메뉴명 알림, 화면이 좁으면 햄버거 메뉴로 바뀝니다.',
    component: Section03Navigation,
  },
  {
    id: 4,
    title: 'Dropdown',
    description: 'Select + MenuItem 드롭다운. 6개 옵션 중 하나를 고르면 선택값이 실시간으로 표시됩니다.',
    component: Section04Dropdown,
  },
  {
    id: 5,
    title: 'Checkbox',
    description: '다중 선택 체크박스와 전체 선택/해제. 선택된 항목 개수가 실시간으로 표시됩니다.',
    component: Section05Checkbox,
  },
  {
    id: 6,
    title: 'Radio',
    description: 'RadioGroup으로 하나만 선택하는 라디오 버튼. 선택된 옵션이 화면에 표시됩니다.',
    component: Section06Radio,
  },
  {
    id: 7,
    title: 'Slider',
    description: '0~100 범위 슬라이더와 구간 눈금(marks). 현재 값이 실시간으로 표시됩니다.',
    component: Section07Slider,
  },
  {
    id: 8,
    title: 'Modal',
    description: 'Dialog 모달. 제목·내용·확인/취소 버튼이 있고, X 버튼·배경 클릭·ESC 키로도 닫을 수 있습니다.',
    component: Section08Modal,
  },
  {
    id: 9,
    title: 'Card',
    description: 'CardMedia · CardContent · CardActions로 만든 카드를 Grid로 배치. 마우스를 올리면 그림자가 깊어집니다.',
    component: Section09Card,
  },
  {
    id: 10,
    title: 'Drag & Drop',
    description: 'HTML5 Drag and Drop API로 아이템을 다른 영역으로 옮깁니다. 드래그 중에는 아이템과 영역에 시각적 표시가 나타납니다.',
    component: Section10DragDrop,
  },
  {
    id: 11,
    title: 'Scroll',
    description: '높이 300px로 고정된 스크롤 영역. 아래로 내리면 맨 위로 이동하는 Top 버튼이 나타납니다.',
    component: Section11Scroll,
  },
  {
    id: 12,
    title: 'Animation',
    description: 'MUI 트랜지션(Fade · Grow · Slide)과 CSS 키프레임 애니메이션, 그리고 두 가지를 조합한 효과입니다.',
    component: Section12Animation,
  },
  {
    id: 13,
    title: 'Menu',
    description: '버튼을 누르면 아이콘이 포함된 메뉴가 열립니다. 선택한 메뉴가 화면에 표시됩니다.',
    component: Section13Menu,
  },
  {
    id: 14,
    title: 'Sidebar',
    description: 'Drawer 사이드바. 버튼으로 열고 닫으며 왼쪽/오른쪽 위치를 고를 수 있고, 내부 링크로 각 섹션에 이동합니다.',
    component: Section14Sidebar,
  },
  {
    id: 15,
    title: 'Hover',
    description: 'ButtonBase 카드 6개에 색상·크기·그림자·회전·테두리·배경 채우기 호버 효과를 적용했습니다.',
    component: Section15Hover,
  },
  {
    id: 16,
    title: 'Swipe',
    description: 'react-swipeable로 터치/마우스 좌우 스와이프를 감지하는 이미지 슬라이드. 이전/다음 버튼과 현재 번호 표시를 함께 제공합니다.',
    component: Section16Swipe,
  },
  {
    id: 17,
    title: 'Flex Navigation',
    description: 'Flexbox(justify-content: space-between)로 로고와 메뉴 5개를 양 끝에 배치한 네비게이션. 메뉴에 마우스를 올리면 흰색으로 바뀝니다.',
    component: Section17FlexNavigation,
  },
]
