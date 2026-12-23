// Loading placeholders. They reuse the layout classes of the real pages, so nothing jumps
// when the page arrives.

const times = (n, render) => Array.from({ length: n }, (_, i) => render(i))

function Bone({ w = '100%', h = 14, r, ratio, className = '' }) {
  return (
    <span
      className={`bone ${className}`}
      style={{ width: w, height: ratio ? 'auto' : h, aspectRatio: ratio, borderRadius: r }}
    />
  )
}

function Lines({ widths, h, gap }) {
  return (
    <span className="bone-lines" style={{ gap }}>
      {widths.map((w, i) => (
        <Bone key={i} w={w} h={h} />
      ))}
    </span>
  )
}

function Loading({ as: Tag = 'main', className = '', children }) {
  return (
    <Tag id="main" className={`skeleton ${className}`} aria-busy="true">
      <p className="sr-only" role="status">
        Chargement…
      </p>
      <div aria-hidden="true">{children}</div>
    </Tag>
  )
}

const Story = () => (
  <div className="story">
    <Bone ratio={16 / 10} r={0} />
    <div className="story-body">
      <Lines widths={['45%', '95%', '70%', '100%', '60%']} />
    </div>
  </div>
)

const Card = () => (
  <div className="card">
    <div className="card-media">
      <Bone className="card-img" ratio={4 / 3} />
    </div>
    <div className="skeleton-pad">
      <Lines widths={['40%', '75%', '55%', '90%', '100%']} />
    </div>
  </div>
)

const SideCard = ({ rows = 5 }) => (
  <div className="side-card">
    <Lines widths={['60%', ...times(rows, () => '100%')]} gap={16} />
  </div>
)

export function LandingSkeleton() {
  return (
    <Loading>
      <div className="hero bone-dark">
        <div className="container hero-top">
          <div>
            <Lines widths={['80%', '95%', '70%']} h={52} gap={16} />
            <div className="skeleton-gap">
              <Lines widths={['88%', '92%', '84%', '60%']} />
            </div>
            <div className="skeleton-row skeleton-gap">
              <Bone w={190} h={52} r={99} />
              <Bone w={170} h={18} />
            </div>
          </div>
          <div className="skeleton-stamp">
            <Bone w={250} h={300} r={6} />
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container">
          <Bone w={240} h={40} />
          <div className="skeleton-news">
            {times(2, (i) => (
              <Bone key={i} h={440} r={18} />
            ))}
          </div>
        </div>
      </div>
    </Loading>
  )
}

export function AboutSkeleton() {
  return (
    <Loading>
      <div className="about">
        <div className="container about-grid">
          <div>
            <Lines widths={['60%', '75%']} h={56} gap={16} />
            <div className="skeleton-gap">
              <Lines widths={['95%', '100%', '80%']} h={18} />
            </div>
            <div className="skeleton-gap">
              <Lines widths={['90%', '95%', '88%', '50%']} />
            </div>
            <div className="skeleton-row skeleton-gap">
              {times(5, (i) => (
                <Bone key={i} w={96} h={38} r={99} />
              ))}
            </div>
          </div>
          <Bone className="picture" ratio={4 / 5} r={24} />
        </div>
      </div>
    </Loading>
  )
}

export function NewsSkeleton() {
  return (
    <Loading className="page">
      <div className="app-wide">
        <Lines widths={['min(420px, 80%)', 'min(560px, 95%)']} h={26} />
        <div className="skeleton-row skeleton-gap">
          {times(6, (i) => (
            <Bone key={i} w={i ? 130 : 64} h={34} r={99} />
          ))}
        </div>
        <div className="news-layout skeleton-gap">
          <div className="news-main">
            <div className="story story-lead">
              <div className="story-media">
                <Bone ratio={4 / 3} r={0} />
              </div>
              <div className="story-body">
                <Lines widths={['50%', '100%', '90%', '65%']} h={22} />
                <div className="skeleton-gap">
                  <Lines widths={['100%', '95%', '70%']} />
                </div>
              </div>
            </div>
            <div className="stories">
              {times(4, (i) => (
                <Story key={i} />
              ))}
            </div>
          </div>
          <div className="news-side">
            <SideCard rows={4} />
            <SideCard rows={7} />
          </div>
        </div>
      </div>
    </Loading>
  )
}

export function ArticleSkeleton() {
  return (
    <Loading className="page read">
      <div className="app-wide">
        <div className="read-head">
          <Bone w={170} />
          <div className="skeleton-gap">
            <Lines widths={['100%', '75%']} h={46} gap={14} />
          </div>
          <div className="skeleton-gap">
            <Lines widths={['100%', '85%']} h={18} />
          </div>
        </div>
        <div className="read-hero">
          <Bone className="picture" ratio={21 / 10} />
        </div>
        <div className="read-body">
          <Lines widths={['100%', '96%', '100%', '92%', '60%']} />
        </div>
      </div>
    </Loading>
  )
}

export function ForumSkeleton() {
  return (
    <Loading className="page">
      <div className="app-wide">
        <Lines widths={['min(200px, 60%)', 'min(520px, 95%)']} h={26} />
        <div className="forum-layout skeleton-gap">
          <div className="forum-side">
            <Bone h={46} r={99} />
            <div className="forum-nav skeleton-rubrics">
              <Lines widths={times(7, () => '100%')} h={24} gap={16} />
            </div>
          </div>
          <div className="threads">
            {times(6, (i) => (
              <div key={i} className="thread-row">
                <Bone w={38} h={38} r="50%" />
                <Lines widths={['22%', '70%', '85%', '35%']} />
                <Bone w={48} h={40} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Loading>
  )
}

export function ThreadSkeleton() {
  return (
    <Loading className="page">
      <div className="app-wide thread-page">
        <div>
          <Lines widths={['80px', '130px']} />
          <div className="skeleton-gap">
            <Bone w="80%" h={34} />
          </div>
          <div className="skeleton-gap">
            <Bone h={130} r={18} />
          </div>
          {times(3, (i) => (
            <div key={i} className="skeleton-post">
              <Bone w={40} h={40} r="50%" />
              <Lines widths={['35%', '100%', '85%']} />
            </div>
          ))}
        </div>
        <SideCard rows={4} />
      </div>
    </Loading>
  )
}

export function MarketSkeleton() {
  return (
    <Loading className="market">
      <div className="market-hero">
        <div className="app-wide">
          <Bone w="min(420px, 80%)" h={30} />
          <div className="tiles skeleton-tiles">
            {times(7, (i) => (
              <span key={i} className="tile">
                <Bone w={62} h={62} r="50%" />
                <Bone w={56} h={11} />
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="recs">
        <div className="app-wide">
          <div className="recs-head">
            <Bone w={280} h={22} />
          </div>
          <div className="recs-row">
            {times(5, (i) => (
              <Card key={i} />
            ))}
          </div>
        </div>
      </div>
      <div className="app-wide app-layout">
        <div className="filters">
          <Lines widths={times(10, (i) => (i % 4 ? '100%' : '55%'))} gap={16} />
        </div>
        <div className="grid">
          {times(8, (i) => (
            <Card key={i} />
          ))}
        </div>
      </div>
    </Loading>
  )
}

export function LoginSkeleton() {
  return (
    <Loading as="div" className="skeleton-auth">
      <div className="auth">
        <div className="auth-side bone-dark">
          <Bone w={200} h={40} />
          <Lines widths={['80%', '60%']} h={28} />
        </div>
        <div className="auth-main">
          <div className="auth-panel">
            <Lines widths={['70%', '85%']} h={26} />
            <div className="skeleton-gap">
              <Lines widths={['100%', '100%', '100%']} h={50} gap={26} />
            </div>
            <div className="skeleton-gap">
              <Lines widths={['100%', '100%']} h={92} gap={14} />
            </div>
          </div>
        </div>
      </div>
    </Loading>
  )
}

export function SoonSkeleton() {
  return (
    <Loading as="div" className="soon bone-dark">
      <Bone w={200} h={40} />
      <div className="skeleton-gap">
        <Lines widths={['min(560px, 80vw)', 'min(320px, 60vw)']} h={36} />
      </div>
    </Loading>
  )
}
