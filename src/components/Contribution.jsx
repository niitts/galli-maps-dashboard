import { MapPin, Building2, User, Calendar } from "lucide-react";

const contributionsData = [
  {
    id: 1,
    type: "place",
    userName: "Rajesh Sharma",
    itemName: "Swayambhunath Stupa",
    location: "Kathmandu",
    date: "2026-03-15",
  },
  {
    id: 2,
    type: "business",
    userName: "Sita Thapa",
    itemName: "Himalayan Java Coffee",
    location: "Lalitpur",
    date: "2026-03-15",
  },
  {
    id: 3,
    type: "place",
    userName: "Mohan Adhikari",
    itemName: "Phewa Lake",
    location: "Pokhara",
    date: "2026-03-14",
  },
  {
    id: 4,
    type: "business",
    userName: "Anita Gurung",
    itemName: "Bhat Bhateni Supermarket",
    location: "Kathmandu",
    date: "2026-03-14",
  },
  {
    id: 5,
    type: "place",
    userName: "Krishna Basnet",
    itemName: "Pashupatinath Temple",
    location: "Kathmandu",
    date: "2026-03-13",
  },
  {
    id: 6,
    type: "business",
    userName: "Deepak Rai",
    itemName: "Nanglo Restaurant",
    location: "Pokhara",
    date: "2026-03-13",
  },
];

export default function Contributions() {

  const placeContributions = contributionsData.filter(
    (c) => c.type === "place"
  );

  const businessContributions = contributionsData.filter(
    (c) => c.type === "business"
  );

  const ContributionCard = ({ contribution }) => {

    const Icon = contribution.type === "place" ? MapPin : Building2;

    const bgColor =
      contribution.type === "place" ? "bg-green-50" : "bg-blue-50";

    const iconColor =
      contribution.type === "place" ? "text-green-600" : "text-blue-600";

    return (
      <div className={`rounded-lg ${bgColor} p-4 hover:shadow-md`}>
        <div className="flex gap-4">

          <div
            className={`rounded-full p-3 ${
              contribution.type === "place"
                ? "bg-green-100"
                : "bg-blue-100"
            }`}
          >
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>

          <div className="flex-1">

            <h4 className="font-semibold text-gray-900">
              {contribution.itemName}
            </h4>

            <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
              <User className="h-4 w-4" />
              <span>Added by {contribution.userName}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <MapPin className="h-4 w-4" />
              <span>{contribution.location}</span>
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <Calendar className="h-3 w-3" />
              <span>
                {new Date(contribution.date).toLocaleDateString()}
              </span>
            </div>

          </div>

          <button
            onClick={() => console.log("View status:", contribution.id)}
            className={`px-4 py-2 rounded text-white text-sm ${
              contribution.type === "place"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            See Status
          </button>

        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-3xl font-bold text-gray-900">Contributions</h2>
        <p className="text-gray-600">
          Recent places and businesses added by users
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-lg shadow-sm flex items-center gap-3">
          <MapPin className="h-6 w-6 text-green-600" />
          <div>
            <p className="text-sm text-gray-600">Places Added</p>
            <p className="text-2xl font-bold">{placeContributions.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm flex items-center gap-3">
          <Building2 className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-gray-600">Businesses Added</p>
            <p className="text-2xl font-bold">{businessContributions.length}</p>
          </div>
        </div>

      </div>

      {/* Places */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-green-600" />
          Added Places
        </h3>

        <div className="space-y-3">
          {placeContributions.map((contribution) => (
            <ContributionCard
              key={contribution.id}
              contribution={contribution}
            />
          ))}
        </div>
      </div>

      {/* Businesses */}
      <div className="bg-white p-6 rounded-lg shadow-sm">

        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-blue-600" />
          Added Businesses
        </h3>

        <div className="space-y-3">
          {businessContributions.map((contribution) => (
            <ContributionCard
              key={contribution.id}
              contribution={contribution}
            />
          ))}
        </div>

      </div>

    </div>
  );
}