// Smooth section edges. Sits at the bottom of a section and is filled with the
// colour of the section that follows, so the boundary reads as one soft curve.
const shapes = {
  belly: "M0 0Q720 144 1440 0V72H0Z", // this section bulges down into the next
  hump: "M0 72Q720 -60 1440 72Z", // the next section rises in the middle
  wave: "M0 44C360 -8 1000 96 1440 18V72H0Z", // a long soft wave
  slope: "M0 72C520 72 900 6 1440 6V72H0Z", // eases up towards the right
} as const;

export function Edge({ shape, fill, className = "" }: { shape: keyof typeof shapes; fill: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={`edge ${className}`} viewBox="0 0 1440 72" preserveAspectRatio="none">
      <path d={shapes[shape]} fill={fill} />
    </svg>
  );
}
