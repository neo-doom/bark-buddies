import { COLORS } from '../theme';

export default function ScreenFrame({ children }) {
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      fontFamily: '"Fredoka", system-ui, sans-serif', color: COLORS.ink,
    }}>{children}</div>
  );
}
