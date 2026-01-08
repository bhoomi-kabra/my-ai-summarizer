import { prisma } from "@/lib/prisma";
import { createSummaryAction } from "./actions/noteActions";
import ReactMarkdown from 'react-markdown';

export default async function Home() {
  // Fetch all notes from Neon
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="max-w-4xl mx-auto p-8 min-h-screen bg-white text-black">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-indigo-600">Smart Study AI</h1>
        <p className="text-gray-500 font-medium">Simplify your lecture notes in seconds.</p>
      </header>

      {/* Input Form */}
      <form action={createSummaryAction} className="flex flex-col gap-4 mb-12 p-6 bg-slate-50 rounded-2xl border border-slate-200">
        <input 
          name="title" 
          placeholder="Topic (e.g., Photosynthesis)" 
          className="p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
          required 
        />
        <textarea 
          name="content" 
          placeholder="Paste your study material or lecture notes here..." 
          className="p-3 rounded-lg border border-slate-300 h-44 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
          required 
        />
        <button type="submit" className="bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-all active:scale-95">
          Summarize & Save ✨
        </button>
      </form>

      {/* Display List of Summaries */}
      <div className="space-y-8">
        {notes.length === 0 && <p className="text-gray-400 italic text-center">No notes summarized yet.</p>}
        {notes.map((note) => (
          <div key={note.id} className="p-6 border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold mb-4 text-indigo-900">{note.title}</h2>
            
            {/* Wrap ReactMarkdown in a div to fix the TypeScript className error */}
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
              <ReactMarkdown>
                {note.summary || "Summary generation failed."}
              </ReactMarkdown>
            </div>

            <details className="mt-6 border-t pt-4">
              <summary className="text-sm font-medium text-gray-400 cursor-pointer hover:text-indigo-500">
                View Original Notes
              </summary>
              <p className="mt-3 p-4 bg-slate-50 rounded-lg text-sm italic text-gray-600 whitespace-pre-wrap">
                {note.content}
              </p>
            </details>
          </div>
        ))}
      </div>
    </main>
  );
}