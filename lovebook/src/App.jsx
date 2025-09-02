import React, { useState } from "react";
import Page from "./components/Page.jsx";

const sampleParagraph = `From the very first moment, I knew this story would be ours. 
Every glance, every laugh, every tiny moment has turned into something beautiful.
This is only the beginning — and I can't wait to relive it with you, page by page.`;

const pages = [
  {
    title: "Cover",
    kind: "cover",
    content: "💖 Our Love Book 💖\nTap Next to open the first page.",
    doodles: [{ type: "heart", pos: "top-6 right-6", size: 36 }],
  },
  {
    title: "Chapter 1",
    kind: "text",
    content: sampleParagraph.repeat(6),
    doodles: [
      { type: "flower", pos: "top-10 left-8", size: 42 },
      { type: "sparkle", pos: "bottom-16 right-10", size: 28 }
    ],
  },
  {
    title: "Chapter 1 (cont.)",
    kind: "text",
    content: sampleParagraph.repeat(5),
    doodles: [
      { type: "heart", pos: "bottom-10 left-10", size: 32 },
      { type: "sparkle", pos: "top-12 right-14", size: 26 }
    ],
  },
  {
    title: "The End",
    kind: "end",
    content: "✨ Thank you for reading. The rest of our story continues with you. ✨",
    doodles: [{ type: "flower", pos: "bottom-10 right-8", size: 40 }],
  },
];

export default function App() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => Math.min(i + 1, pages.length - 1));
  const prev = () => setIndex((i) => Math.max(i - 1, 0));

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-[720px] max-w-[92vw]">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="font-display text-2xl text-rose-700 select-none">
            {pages[index].title}
          </h1>
          <div className="text-sm text-rose-600/70 font-body select-none">
            Page {index + 1} / {pages.length}
          </div>
        </div>

        <Page key={index} data={pages[index]} className="page-anim-enter" />

        <div className="mt-5 flex justify-between">
          <button
            onClick={prev}
            disabled={index === 0}
            className="px-4 py-2 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ◀ Prev
          </button>
          <button
            onClick={next}
            disabled={index === pages.length - 1}
            className="px-4 py-2 rounded-full bg-rose-500 text-white hover:bg-rose-600 disabled:opacity-40 disabled:cursor-not-allowed transition shadow"
          >
            Next ▶
          </button>
        </div>
      </div>
    </div>
  );
}
