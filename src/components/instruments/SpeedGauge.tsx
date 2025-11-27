import { ObcSpeedGauge } from "@ocean-industries-concept-lab/openbridge-webcomponents-react/navigation-instruments/speed-gauge/speed-gauge";

interface SpeedGaugeProps {
  speed?: number; // current speed value
  minSpeed?: number;
  maxSpeed?: number; // maximum gauge value
  label?: string; // optional label
}

export function SpeedGauge({
  speed = 10,
  minSpeed = -20,
  maxSpeed = 80,
}: SpeedGaugeProps) {
  return (
    <ObcSpeedGauge
      speed={speed}
      minSpeed={minSpeed}
      maxSpeed={maxSpeed}
      labels={true}
      showReadout={true}
      setpoint={5}
    />
  );
}