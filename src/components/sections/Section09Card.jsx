import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Grid,
  Typography,
} from '@mui/material'

// 카드 데이터 목록
// 외부 이미지 없이도 동작하도록 CardMedia 영역은 그라데이션 + 이모지로 표현합니다.
const cards = [
  {
    id: 1,
    title: '여행',
    emoji: '✈️',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    description: '새로운 도시를 탐험하고 잊지 못할 추억을 만들어 보세요.',
  },
  {
    id: 2,
    title: '음식',
    emoji: '🍜',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    description: '지역의 맛집과 숨은 로컬 음식을 소개합니다.',
  },
  {
    id: 3,
    title: '자연',
    emoji: '🌿',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    description: '도심을 벗어나 자연 속에서 여유를 즐겨 보세요.',
  },
]

/**
 * 09. Card 섹션
 * CardMedia · CardContent · CardActions로 구성된 카드 3개를 Grid로 배치합니다.
 * 마우스를 올리면 그림자가 깊어지고 살짝 떠오릅니다.
 */
function Section09Card() {
  return (
    // 화면 폭에 따라 한 줄에 1개(xs) → 2개(sm) → 3개(md) 배치
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid key={card.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            elevation={2}
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: 'box-shadow 0.25s, transform 0.25s',
              '&:hover': {
                boxShadow: 10, // elevation 2 → 10
                transform: 'translateY(-4px)',
              },
            }}
          >
            <CardMedia
              component="div"
              role="img"
              aria-label={`${card.title} 이미지`}
              sx={{
                height: 140,
                background: card.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 56,
              }}
            >
              {card.emoji}
            </CardMedia>

            {/* flexGrow: 내용 길이가 달라도 버튼 위치를 카드 하단에 맞춤 */}
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" component="h3" gutterBottom>
                {card.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {card.description}
              </Typography>
            </CardContent>

            <CardActions>
              <Button size="small" onClick={() => alert(`'${card.title}' 카드를 공유합니다!`)}>
                공유
              </Button>
              <Button size="small" onClick={() => alert(`'${card.title}' 카드 자세히 보기`)}>
                자세히 보기
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default Section09Card
