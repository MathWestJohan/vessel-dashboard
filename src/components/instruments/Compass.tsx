import { ObcCompass } from "@ocean-industries-concept-lab/openbridge-webcomponents-react/navigation-instruments/compass/compass";

export function Compass() {
  return (
    <ObcCompass
      heading={45}               // Current heading in degrees
      headingSetPoint={90}       // Desired heading setpoint
      // courseOverGround={60}      // COG hollow arrow
      // windSpeed={4}              // Beaufort scale
      // windFromDirection={135}    // Wind direction
      // currentSpeed={3}           // Current strength
      // currentFromDirection={60}  // Current direction
      rotationsPerMinute={0}     // Compass animation speed
      // direction="northUp"        // Compass orientation mode
      // atHeadingSetpoint={false}  
      // autoAtHeadingSetpointDeadband={2}
      // touching={false}
    />
  );
}