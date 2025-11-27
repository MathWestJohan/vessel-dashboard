import { ObcAzimuthThrusterLabeled} 
from "@ocean-industries-concept-lab/openbridge-webcomponents-react/navigation-instruments/azimuth-thruster-labeled/azimuth-thruster-labeled";

interface AzimuthThrusterProps {
  label?: string;
  angle?: number;
  thrust?: number;
  angleSetpoint?: number;
  thrustSetpoint?: number;
}

export function AzimuthThruster({
  label = "Thruster 1",
  angle = 45,
  thrust = 20,
  angleSetpoint = 140,
  thrustSetpoint = 70,
}: AzimuthThrusterProps) {
  return (
    <ObcAzimuthThrusterLabeled
      angle={angle}
      thrust={thrust}
      angleSetpoint={angleSetpoint}
      thrustSetpoint={thrustSetpoint}
      label={label}
      size="large"
      topPropeller="cap"
      bottomPropeller="single"
      {...({} as any)} // suppress TS errors
    />
  );
}