interface CurvedTabBackdropProps {
  barWidth: number;
  activeCenterX: number;
}

const BAR_HEIGHT = 68;
const NOTCH_HALF_WIDTH = 44;
const NOTCH_DEPTH = 33;

/** White pill SVG backdrop with a smooth animated concave cutout under the active orb. */
export const CurvedTabBackdrop: React.FC<CurvedTabBackdropProps> = ({ barWidth, activeCenterX }) => {
  const svgWidth = barWidth * 2;
  const cx = barWidth;
  const shiftX = activeCenterX - barWidth;

  const pathData = [
    'M 0 0',
    `L ${cx - NOTCH_HALF_WIDTH} 0`,
    `C ${cx - 30} 0, ${cx - 28} ${NOTCH_DEPTH}, ${cx} ${NOTCH_DEPTH}`,
    `C ${cx + 28} ${NOTCH_DEPTH}, ${cx + 30} 0, ${cx + NOTCH_HALF_WIDTH} 0`,
    `L ${svgWidth} 0`,
    `L ${svgWidth} ${BAR_HEIGHT}`,
    `L 0 ${BAR_HEIGHT}`,
    'Z',
  ].join(' ');

  return (
    <div className="floating-tab-backdrop-clip" aria-hidden="true">
      <svg
        width={svgWidth}
        height={BAR_HEIGHT}
        viewBox={`0 0 ${svgWidth} ${BAR_HEIGHT}`}
        className="floating-tab-backdrop-svg"
        style={{ transform: `translate3d(${shiftX}px, 0, 0)` }}
      >
        <path d={pathData} fill="#ffffff" />
      </svg>
    </div>
  );
};
