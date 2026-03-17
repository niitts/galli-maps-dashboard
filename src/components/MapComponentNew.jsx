import React, { useRef } from "react"
import Map, { Marker, NavigationControl } from "react-map-gl/maplibre"
import maplibregl from "maplibre-gl"

export default function MapComponentNew({ mapRef }) {

  const localRef = useRef(null)

  const ref = mapRef || localRef

  return (

    <div style={{ width: "100%", height: "500px" }}>

      <Map
        ref={ref}
        mapLib={maplibregl}

        initialViewState={{
          longitude: 85.324,
          latitude: 27.7172,
          zoom: 12
        }}

        mapStyle="https://map-init.gallimap.com/styles/light/style.json"

        style={{
          width: "100%",
          height: "100%",
          borderRadius: "12px"
        }}

        onMoveEnd={(event) => {

          const zoom = event.viewState.zoom

          if (ref.current) {
            const bounds = ref.current.getBounds()

            console.log("Zoom:", zoom)
            console.log("Bounds:", bounds)
          }

        }}

      >

        <NavigationControl position="top-right" />

        {/* Example marker */}
        <Marker longitude={85.324} latitude={27.7172}>
          <div style={{
            background: "#f59e0b",
            width: "14px",
            height: "14px",
            borderRadius: "50%"
          }} />
        </Marker>

      </Map>

    </div>

  )
}