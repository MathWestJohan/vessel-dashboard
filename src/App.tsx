import { useState } from "react";
import { ObcTopBar } from "@ocean-industries-concept-lab/openbridge-webcomponents-react/components/top-bar/top-bar";
import { ObcPalette } from "@ocean-industries-concept-lab/openbridge-webcomponents/dist/components/brilliance-menu/brilliance-menu";
import { ObcClock } from "@ocean-industries-concept-lab/openbridge-webcomponents-react/components/clock/clock.js";
import {
  ObcBrillianceMenu,
  type ObcPaletteChangeEvent,
} from "@ocean-industries-concept-lab/openbridge-webcomponents-react/components/brilliance-menu/brilliance-menu";

import "./App.css";
import useMinuteUpdate from "./hooks/useMinuteUpdate";
import { Compass } from "./components/instruments/Compass";
import { SpeedGauge } from "./components/instruments/SpeedGauge";
import { AzimuthThruster } from "./components/instruments/AzimuthThruster";
// import { NavigationMenu } from "./components/NavigationMenu";


// const handleBrillianceChange = (e: CustomEvent) => {
//   document.documentElement.setAttribute("data-obc-theme", e.detail.value);
// };

function App() {
  const [isBrillianceMenuOpen, setIsBrillianceMenuOpen] = useState(false);
  // const [showBrillianceMenu, setShowBrillianceMenu] = useState(false);
  const [palette, setPalette] = useState(ObcPalette.day);
  const date = useMinuteUpdate();

  // const handleDimmingButtonClicked = () => { // This function toggles the state when the dimming button is clicked and menu shows up
  //   setShowBrillianceMenu(!showBrillianceMenu);
  // };

  const handlePalleteChange = (e: ObcPaletteChangeEvent) => { // function that changes the theme in the html
    document.documentElement.setAttribute("data-obc-theme", e.detail.value);
    setPalette(e.detail.value);
  };

  return (
    <>
      <header>
        <ObcTopBar
          showDimmingButton
          appTitle="GigaProject"
          pageName="Dashboard"
          className="topbar"
          showClock
          showDate
          dimmingButtonActivated={isBrillianceMenuOpen} // Sets the dimming button state (highlighted or active) based on menu visibility
          onDimmingButtonClicked={() =>
            setIsBrillianceMenuOpen(!isBrillianceMenuOpen)
          // onDimmingButtonClicked={handleDimmingButtonClicked} // Callback triggered when user clicks the dimming button
          }
        >
          <ObcClock date={date} timeZoneOffsetHours={1} showDate slot="clock" />
        </ObcTopBar>
      </header>
      <main>
        {/* <NavigationMenu className="navmenu" /> */}
        <div className="dashboard">
          <div className="compass-wrapper">
            <Compass/>
          </div>
          {/* <SpeedGauge /> */}
          <div className="thruster-left-wrapper">
            <AzimuthThruster />
          </div>
          <div className="speed-wrapper">
            <SpeedGauge/>
          </div>
          <div className="thruster-right-wrapper">
            <AzimuthThruster label="Thruster 2"/>
          </div>
        </div>
        {isBrillianceMenuOpen && ( // conditional rendering. Menu is rendered only if state is true.
          <ObcBrillianceMenu // hides the brightness slider (specific to this component). AND applies CSS styles (like position: fixed and anchoring to the dimming button).
            onPaletteChanged={handlePalleteChange}
            palette={palette}
            className="brilliance" 
            hideBrightness
            /> 
        )}
      </main>
    </>
  );
}


export default App;