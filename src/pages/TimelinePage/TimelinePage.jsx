import { useContext, useState } from "react";
import { TimelineContext } from "../../context/TimelineContext";
import { FaPhone, FaComment, FaVideo, FaFilter } from "react-icons/fa";

const typeConfig = {
  Call: { icon: <FaPhone />, color: "text-green-600", bg: "bg-green-100" },
  Text: { icon: <FaComment />, color: "text-blue-600", bg: "bg-blue-100" },
  Video: { icon: <FaVideo />, color: "text-purple-600", bg: "bg-purple-100" },
};

const TimelinePage = () => {
  const { timeline } = useContext(TimelineContext);
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Call", "Text", "Video"];

  const filtered =
    filter === "All" ? timeline : timeline.filter((e) => e.type === filter);

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Timeline</h1>
      <p className="text-gray-500 mb-6">Your interaction history with friends.</p>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <FaFilter className="text-gray-400 mt-2" />
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn btn-sm ${
              filter === f ? "bg-emerald-600 text-white border-none" : "btn-outline"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <FaComment className="text-5xl mx-auto mb-4 opacity-30" />
          <p className="text-lg">No interactions yet.</p>
          <p className="text-sm mt-1">
            Go to a friend's page and log a call, text, or video chat.
          </p>
        </div>
      ) : (
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

          <ul className="space-y-6 pl-14">
            {filtered.map((entry) => {
              const config = typeConfig[entry.type];
              return (
                <li key={entry.id} className="relative">
                  {/* Icon bubble */}
                  <div
                    className={`absolute -left-8 w-8 h-8 rounded-full flex items-center justify-center ${config.bg} ${config.color} shadow border-2 border-white`}
                  >
                    {config.icon}
                  </div>

                  <div className="card shadow-sm border border-gray-100 bg-base-100">
                    <div className="card-body p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={entry.friendPicture}
                          alt={entry.friendName}
                          className="w-9 h-9 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold text-gray-800">{entry.title}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(entry.date).toLocaleString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        <span
                          className={`ml-auto badge badge-sm ${config.bg} ${config.color} border-none`}
                        >
                          {entry.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TimelinePage;
