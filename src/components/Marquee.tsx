const words = ["Strength Training", "Cardio Zone", "Free Weights", "Functional Training", "Personal Training"];

export function Marquee() {
  return (
    <div className="marquee overflow-hidden bg-ember py-3 text-ink md:py-4">
      <p className="sr-only">{words.join(", ")}</p>
      <div aria-hidden className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {[...words, ...words].map((word, i) => (
              <li key={`${word}-${i}`} className="display flex items-center whitespace-nowrap text-xl md:text-3xl">
                <span className="px-6 md:px-8">{word}</span>
                <span className="h-5 w-2 -skew-x-[24deg] bg-ink" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
