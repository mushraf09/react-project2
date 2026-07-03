import React, { useId } from "react";

const cards = [
  {
    id: "gallery",
    title: "Glow Gallery",
    description: "Discover a polished collection of UI pieces that feel premium and modern.",
    buttonText: "Explore Glow",
    accent: "from-cyan-500 to-blue-500",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "state",
    title: "Live State",
    description: "See how tiny state changes can bring smooth motion and better user feedback.",
    buttonText: "Open State",
    accent: "from-fuchsia-500 to-pink-500",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "styling",
    title: "Tailwind Magic",
    description: "Build standout layouts with fresh colors, spacing, and shadow effects.",
    buttonText: "Try Magic",
    accent: "from-emerald-500 to-teal-500",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=800&q=80",
  },
];

function ArrayObjectCard() {
  const idPrefix = useId();

  return (
    <div className="mx-auto my-6 max-w-3xl rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-4 text-white shadow-2xl">
      <h2 className="mb-4 text-xl font-semibold tracking-wide text-cyan-300">
        Three Unique Cards with useId
      </h2>
      <div className="flex flex-row flex-wrap gap-4">
        {cards.map((card) => (
          <div
            key={`${idPrefix}-${card.id}`}
            id={`${idPrefix}-${card.id}`}
            className={`rounded-xl border border-slate-600 bg-gradient-to-r ${card.accent} p-[1px] shadow-lg`}
          >
            <div className="rounded-[12px] bg-slate-900/90 p-4">
              <img
                src={card.image}
                alt={card.title}
                className="mb-2 h-15 w-small rounded-lg object-cover"
              />
              <p className="mb-1 text-base font-bold text-white">{card.title}</p>
              <p className="mb-3 text-sm leading-5 text-slate-300">{card.description}</p>
              <button
                type="button"
                className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 text-sm font-black text-white shadow-md transition duration-200 hover:scale-105 hover:from-cyan-300 hover:to-blue-400"
              >
                {card.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArrayObjectCard;
