import { FaUserPlus } from "react-icons/fa";
import { Link } from "react-router";

const Banner = ({ friends }) => {
  const total = friends.length;
  const strong = friends.filter((f) => f.status === "on-track").length;
  const attention = friends.filter((f) => f.status === "overdue").length;
  const almostDue = friends.filter((f) => f.status === "almost due").length;

  const summaryCards = [
    {
      label: "Total Friends",
      value: total,
      desc: "People in your circle",
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Strong Bonds",
      value: strong,
      desc: "You interact regularly",
      color: "bg-green-50 text-green-700",
    },
    {
      label: "Almost Due",
      value: almostDue,
      desc: "Reach out soon",
      color: "bg-yellow-50 text-yellow-700",
    },
    {
      label: "Needs Attention",
      value: attention,
      desc: "Haven't talked recently",
      color: "bg-red-50 text-red-700",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          The People Who Matter,{" "}
          <span className="text-emerald-600">All in One Place.</span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto mb-8 text-lg">
          Keep your meaningful connections close and organized. Never forget the
          moments, conversations, and bonds that truly count.
        </p>
        <Link to="/" className="btn bg-emerald-600 text-white border-none hover:bg-emerald-700 gap-2">
          <FaUserPlus />
          Add a Friend
        </Link>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {summaryCards.map((card, i) => (
            <div
              key={i}
              className={`rounded-xl p-5 text-left shadow-sm ${card.color}`}
            >
              <p className="text-3xl font-bold">{card.value}</p>
              <p className="font-semibold text-sm mt-1">{card.label}</p>
              <p className="text-xs opacity-70 mt-1">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;
