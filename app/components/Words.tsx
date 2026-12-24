// Slide-up reveal, word by word (not per letter, which would break Thai vowels).
export default function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i}>
      <span className="wd"><span style={{ transitionDelay: `${delay + i * 0.06}s` }}>{w}</span></span>{" "}
    </span>
  ));
}
