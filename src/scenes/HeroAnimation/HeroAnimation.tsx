import { Stage } from '@/animation';
import { Palette, StageDimensions } from '@/scenes/constants';
import { Hud } from '@/scenes/Hud';
import { ActIndex } from '@/scenes/ActIndex';
import { Act1Transmission } from '@/scenes/Act1Transmission';
import { Act2Bodies } from '@/scenes/Act2Bodies';
import { Act3Eclipse } from '@/scenes/Act3Eclipse';
import { Act4Orbit } from '@/scenes/Act4Orbit';
import { Act5OpenChannel } from '@/scenes/Act5OpenChannel';

export interface HeroAnimationProps {
  showPlaybackBar?: boolean;
  showShadow?: boolean;
}

export function HeroAnimation({
  showPlaybackBar = false,
  showShadow = false,
}: HeroAnimationProps = {}) {
  return (
    <Stage
      width={StageDimensions.width}
      height={StageDimensions.height}
      duration={18}
      background={Palette.black}
      persistKey="dev-portfolio-intro"
      showPlaybackBar={showPlaybackBar}
      showShadow={showShadow}
    >
      <Hud />
      <ActIndex />
      <Act1Transmission />
      <Act2Bodies />
      <Act3Eclipse />
      <Act4Orbit />
      <Act5OpenChannel />
    </Stage>
  );
}
