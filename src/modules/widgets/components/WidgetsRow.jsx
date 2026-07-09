// src/modules/widgets/components/WidgetsRow.jsx
import ClockWidget from "./ClockWidget";
import WeatherWidget from "./WeatherWidget";
import CalendarWidget from "./CalendarWidget";

function WidgetsRow() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <ClockWidget />
      <WeatherWidget />
      <CalendarWidget />
    </div>
  );
}

export default WidgetsRow;
