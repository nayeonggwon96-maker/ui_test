import { Box } from '@mui/material';

/** 메뉴 항목 목록 */
const menuItems = ['홈', '소개', '상품', '연락처', '설정'];

/**
 * 17. Flex Navigation 섹션
 * Flexbox만으로 만든 네비게이션 바입니다.
 * - 바깥 박스: display flex + justifyContent space-between 으로 로고(왼쪽)와 메뉴(오른쪽)를 양 끝에 배치
 * - 메뉴 박스: display flex + gap 15px 로 메뉴 항목을 가로로 나열
 */
function Section17FlexNavigation() {
  /** 데모용 링크이므로 클릭 시 페이지 이동(맨 위로 점프)을 막습니다. */
  const handleMenuClick = (event) => {
    event.preventDefault();
  };

  return (
    <Box
      component="nav"
      aria-label="Flex 네비게이션 예시"
      sx={{
        width: '100%',
        height: '60px',
        bgcolor: '#2d3748',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: { xs: 2, md: 3 },
        borderRadius: 1,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      }}
    >
      {/* 1. 로고 박스 (왼쪽) */}
      <Box
        sx={{
          color: '#ffffff',
          fontWeight: 700,
          fontSize: '20px',
          letterSpacing: '0.5px',
          flexShrink: 0,
          mr: 2,
        }}
      >
        MyWebsite
      </Box>

      {/* 2. 메뉴들 박스 (오른쪽) */}
      <Box
        component="ul"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          m: 0,
          p: 0,
          listStyle: 'none',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          scrollbarWidth: 'none',
        }}
      >
        {menuItems.map((item) => (
          <Box component="li" key={item}>
            <Box
              component="a"
              href="#"
              onClick={handleMenuClick}
              sx={{
                color: '#cbd5e0',
                fontSize: '16px',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': { color: '#ffffff' },
                '&:focus-visible': {
                  color: '#ffffff',
                  outline: '2px solid #ffffff',
                  outlineOffset: '4px',
                  borderRadius: '2px',
                },
              }}
            >
              { item }
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Section17FlexNavigation;
