import MapView from "../components/MapComponentNew"

export default function Map() {
  return (

    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Map</h2>
    
      </div>

      <div className="rounded-lg bg-white p-1 shadow-sm">
        <div className="flex h-[600px] items-center justify-center rounded-lg bg-gray-100">
          <div className="text-center h-full w-full">
            
      <MapView />
          </div>
        </div>
      </div>
    </div>
    
  );
}


