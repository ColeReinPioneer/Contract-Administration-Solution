import chatSeed from "../data/chat.seed.json";
import chunks from "../data/chunks.seed.json";

export function fakeSearch(query: string) {
  const q = query.toLowerCase();
  // naive keyword match across chunks
  const hits = chunks.filter(c => q.split(/\s+/).some(tok => c.text.toLowerCase().includes(tok)));
  return hits.slice(0, 3);
}

export function cannedAnswer(query: string) {
  const q = query.toLowerCase();
  for (const row of chatSeed as Array<{match: string[]; answer: string; citations: any[]}>) {
    if (row.match.some(m => q.includes(m))) return row;
  }
  // fallback: show top chunk text as a "citation"
  const hits = fakeSearch(query);
  if (hits.length) {
    return {
      answer: `Here's what I found: "${hits[0].text}"`,
      citations: [{ section: "Unknown", page: hits[0].page }]
    };
  }
  return { answer: "I couldn't find anything relevant in the contract sample.", citations: [] };
}

