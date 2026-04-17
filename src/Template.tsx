import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';

type Props = {
  name: string;
  city: string;
  product: string;
};

export const Template: React.FC<Props> = ({name, city, product}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const slideUp = interpolate(frame, [0, 30], [80, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0D1117',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            opacity: fadeIn,
            transform: `translateY(${slideUp}px)`,
          }}
        >
          <h1
            style={{
              color: '#61DAFB',
              fontSize: 120,
              fontWeight: 900,
              margin: 0,
            }}
          >
            Hi {name}
          </h1>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={60}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 280,
          }}
        >
          <p
            style={{
              color: '#BD34FE',
              fontSize: 64,
              fontWeight: 700,
              margin: 0,
            }}
          >
            {city} 专属
          </p>
          <p
            style={{
              color: '#E5EAF0',
              fontSize: 48,
              margin: '16px 0 0',
            }}
          >
            {product}
          </p>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
