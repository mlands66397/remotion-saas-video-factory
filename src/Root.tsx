import {Composition} from 'remotion';
import {Template} from './Template';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Template"
        component={Template}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          name: 'Alice',
          city: 'New York',
          product: 'Premium',
        }}
      />
    </>
  );
};
