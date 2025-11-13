import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix default marker icon paths (needed for many bundlers)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const MapComponent = ({ setCoordinates, coordinates }) => {
  function LocationMarker() {
    // const [position, setPosition] = useState(null);
    const map = useMapEvents({
      click() {
        // trigger locate when user clicks (calls browser geolocation)
        map.locate();
      },
      locationfound(e) {
        setCoordinates([e.latlng.lng, e.latlng.lat]);
        map.flyTo(e.latlng, map.getZoom());
      },
    });

    return coordinates === null ? null : (
      <Marker position={{ lat: coordinates[1], lng: coordinates[0] }}>
        <Popup>You are here</Popup>
      </Marker>
    );
  }

  return (
    <div style={{ height: "50vh", width: "50vw" }}>
      <MapContainer
        // center can be array [lat, lng] or { lat, lng }
        center={[51.505, -0.09]}
        zoom={13}
        // set to true to allow scroll-to-zoom; false to disable
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker />
      </MapContainer>
    </div>
  );
};

export default MapComponent;
