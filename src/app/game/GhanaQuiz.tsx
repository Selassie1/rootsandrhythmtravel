"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Question = { q: string; options: string[]; answer: string; fact: string };

const QUESTIONS: Question[] = [
  { q: "What is the capital city of Ghana?", options: ["Kumasi", "Accra", "Tamale", "Cape Coast"], answer: "Accra", fact: "Accra is Ghana's capital and largest city, and the starting point for most of our tours." },
  { q: "In which year did Ghana gain independence?", options: ["1957", "1960", "1948", "1966"], answer: "1957", fact: "On 6 March 1957, Ghana became the first sub-Saharan African country to gain independence from colonial rule." },
  { q: "Who was Ghana's first president?", options: ["Jerry Rawlings", "John Kufuor", "Kwame Nkrumah", "Kofi Annan"], answer: "Kwame Nkrumah", fact: "Kwame Nkrumah led Ghana to independence. You can visit his memorial park in central Accra." },
  { q: "What was Ghana called before independence?", options: ["Ivory Coast", "Slave Coast", "Gold Coast", "Grain Coast"], answer: "Gold Coast", fact: "The British colony was called the Gold Coast, after the region's rich gold trade." },
  { q: "What is the name of Ghana's currency?", options: ["Naira", "Cedi", "Shilling", "Rand"], answer: "Cedi", fact: "The cedi takes its name from the Akan word for cowrie shells, once used as money." },
  { q: "What does the Akan word \"Akwaaba\" mean?", options: ["Thank you", "Goodbye", "Welcome", "Family"], answer: "Welcome", fact: "You will hear \"Akwaaba\" everywhere in Ghana. It means welcome." },
  { q: "What does the black star on Ghana's flag stand for?", options: ["The night sky", "African freedom", "Gold", "The ocean"], answer: "African freedom", fact: "The black star is a symbol of African freedom, which is why Ghana's football team is called the Black Stars." },
  { q: "Which European power built Elmina Castle in 1482?", options: ["Britain", "The Netherlands", "Portugal", "Denmark"], answer: "Portugal", fact: "Elmina Castle is one of the oldest European buildings in sub-Saharan Africa and a powerful stop on our heritage tours." },
  { q: "Kakum National Park is famous for what?", options: ["A canopy walkway", "Hot springs", "A volcano", "Sand dunes"], answer: "A canopy walkway", fact: "Kakum's canopy walkway hangs high above the rainforest floor, often paired with a Cape Coast day trip." },
  { q: "Which city was the capital of the Asante (Ashanti) Kingdom?", options: ["Kumasi", "Ho", "Takoradi", "Bolgatanga"], answer: "Kumasi", fact: "Kumasi is still home to the Asantehene, the king of the Asante people." },
  { q: "Kente cloth is most famously woven by the Asante and which other people?", options: ["The Ga", "The Ewe", "The Fante", "The Dagomba"], answer: "The Ewe", fact: "Both the Asante and the Ewe have long kente weaving traditions, each with its own styles and meanings." },
  { q: "What was the \"Year of Return\" in Ghana?", options: ["2007", "2019", "2010", "2023"], answer: "2019", fact: "The Year of Return marked 400 years since enslaved Africans were first recorded arriving in English North America in 1619." },
  { q: "In which region are the Wli Waterfalls?", options: ["Volta", "Northern", "Western", "Ashanti"], answer: "Volta", fact: "The Wli Waterfalls sit near the Togo border in the green hills of the Volta Region." },
  { q: "Which animals are Mole National Park best known for?", options: ["Elephants", "Penguins", "Kangaroos", "Polar bears"], answer: "Elephants", fact: "Mole is Ghana's largest wildlife park, and its elephants are often seen near the watering holes." },
  { q: "What is Ghana's national motto?", options: ["Unity and Progress", "Freedom and Justice", "One People, One Nation", "Peace and Prosperity"], answer: "Freedom and Justice", fact: "\"Freedom and Justice\" appears on Ghana's coat of arms." },
  { q: "Lake Volta is one of the largest what in the world?", options: ["Salt lakes", "Man-made lakes", "Crater lakes", "Frozen lakes"], answer: "Man-made lakes", fact: "Lake Volta was formed by the Akosombo Dam and is one of the largest man-made lakes in the world by surface area." },
  { q: "Accra's famous fantasy coffins, shaped like fish, cars and more, are a tradition of which people?", options: ["The Ga", "The Ewe", "The Asante", "The Nzema"], answer: "The Ga", fact: "Ga carpenters in Teshie, near Accra, carve coffins that celebrate a person's life or job." },
  { q: "Which country does Ghana famously argue with over who makes the best jollof rice?", options: ["Kenya", "Nigeria", "Egypt", "South Africa"], answer: "Nigeria", fact: "The friendly jollof rivalry between Ghana and Nigeria never ends. Come taste it and decide for yourself." },
  { q: "Cape Coast Castle is part of which UNESCO World Heritage site?", options: ["Forts and Castles of Ghana", "Ashanti Traditional Buildings", "Kakum Forest Reserve", "Larabanga Mosque"], answer: "Forts and Castles of Ghana", fact: "Ghana's coastal forts and castles were listed by UNESCO in 1979 as a reminder of the transatlantic slave trade." },
  { q: "Which ocean is on Ghana's southern coast?", options: ["Indian Ocean", "Pacific Ocean", "Atlantic Ocean", "Arctic Ocean"], answer: "Atlantic Ocean", fact: "Ghana's coast runs along the Gulf of Guinea in the Atlantic Ocean." },
];

const ROUND_SIZE = 10;
const BEST_KEY = "rr-quiz-best";

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function rating(score: number) {
  if (score === ROUND_SIZE) return "Perfect! You're an honorary Ghanaian. Akwaaba home!";
  if (score >= 8) return "Excellent! You really know Ghana.";
  if (score >= 5) return "Nice work! A trip with us would make you an expert.";
  return "Good start! Ghana has so much more to show you.";
}

export default function GhanaQuiz() {
  const [round, setRound] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState(0);

  useEffect(() => {
    setBest(Number(localStorage.getItem(BEST_KEY) || 0));
  }, []);

  const start = () => {
    setRound(shuffle(QUESTIONS).slice(0, ROUND_SIZE).map((q) => ({ ...q, options: shuffle(q.options) })));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const choose = (option: string) => {
    if (picked) return;
    setPicked(option);
    if (option === round[index].answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 < round.length) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }
    setFinished(true);
    if (score > best) {
      setBest(score);
      localStorage.setItem(BEST_KEY, String(score));
    }
  };

  const shareText = encodeURIComponent(
    `I scored ${score}/${ROUND_SIZE} on the Ghana trivia quiz by Roots & Rhythm Travel! Can you beat me? https://www.rootsandrhythmtravel.com/game`
  );

  const current = round[index];

  return (
    <main className="min-h-screen bg-[#131A14] text-white pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <p className="text-center text-[#B8860B] text-xs uppercase tracking-[0.3em] mb-3">Roots &amp; Rhythm Travel</p>
        <h1 className="text-center font-serif text-4xl md:text-5xl mb-4">How well do you know Ghana?</h1>

        {round.length === 0 && (
          <div className="text-center mt-10">
            <p className="text-white/70 mb-8">
              {ROUND_SIZE} questions on Ghana&apos;s history, culture, food and places. Every game picks new questions.
            </p>
            {best > 0 && <p className="text-white/50 mb-6 text-sm">Your best score: {best}/{ROUND_SIZE}</p>}
            <button
              onClick={start}
              className="rounded-full bg-[#B8860B] px-10 py-4 font-semibold text-black hover:bg-[#d4a017] transition-colors"
            >
              Start the quiz
            </button>
          </div>
        )}

        {current && !finished && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
            <div className="flex justify-between text-sm text-white/50 mb-3">
              <span>Question {index + 1} of {round.length}</span>
              <span>Score: {score}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 mb-8">
              <div
                className="h-1.5 rounded-full bg-[#B8860B] transition-all"
                style={{ width: `${((index + (picked ? 1 : 0)) / round.length) * 100}%` }}
              />
            </div>

            <h2 className="text-xl md:text-2xl font-semibold mb-6">{current.q}</h2>

            <div className="grid gap-3">
              {current.options.map((option) => {
                const isAnswer = option === current.answer;
                const isPicked = option === picked;
                let style = "border-white/15 hover:border-[#B8860B] hover:bg-white/5";
                if (picked && isAnswer) style = "border-green-500 bg-green-500/15";
                else if (picked && isPicked) style = "border-red-500 bg-red-500/15";
                else if (picked) style = "border-white/10 opacity-50";
                return (
                  <button
                    key={option}
                    onClick={() => choose(option)}
                    disabled={!!picked}
                    className={`rounded-2xl border px-5 py-4 text-left transition-all ${style}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {picked && (
              <div className="mt-6">
                <p className={`font-semibold mb-2 ${picked === current.answer ? "text-green-400" : "text-red-400"}`}>
                  {picked === current.answer ? "Correct!" : `Not quite. The answer is ${current.answer}.`}
                </p>
                <p className="text-white/70 mb-6">{current.fact}</p>
                <button
                  onClick={next}
                  className="rounded-full bg-[#B8860B] px-8 py-3 font-semibold text-black hover:bg-[#d4a017] transition-colors"
                >
                  {index + 1 < round.length ? "Next question" : "See my score"}
                </button>
              </div>
            )}
          </div>
        )}

        {finished && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 text-center">
            <p className="text-white/50 uppercase tracking-widest text-xs mb-2">Your score</p>
            <p className="font-serif text-6xl text-[#B8860B] mb-4">{score}/{ROUND_SIZE}</p>
            <p className="text-lg mb-2">{rating(score)}</p>
            <p className="text-white/50 text-sm mb-8">Best score: {Math.max(best, score)}/{ROUND_SIZE}</p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={start}
                className="rounded-full border border-white/20 px-8 py-3 font-semibold hover:bg-white/10 transition-colors"
              >
                Play again
              </button>
              <a
                href={`https://wa.me/?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-8 py-3 font-semibold hover:bg-white/10 transition-colors"
              >
                Challenge a friend on WhatsApp
              </a>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="text-white/70 mb-4">Ready to see these places for yourself?</p>
              <Link
                href="/tours"
                className="inline-block rounded-full bg-[#B8860B] px-10 py-4 font-semibold text-black hover:bg-[#d4a017] transition-colors"
              >
                Explore our Ghana tours
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}