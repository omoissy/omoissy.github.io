import { problems } from "@/content/site";

export function Problems() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 min-[1000px]:grid-cols-3">
      {problems.map((p) => (
        <li key={p.title}>
          <a href={"#" + p.to} className="block h-full rounded-xl border border-line bg-card p-5 transition hover:border-teal hover:shadow-md">
            <h3 className="text-[19px] font-bold">{p.title}</h3>
            <p className="mt-2 text-muted">{p.line}</p>
            <span className="mt-3 inline-block text-[15px] font-semibold text-teal">See the work <span aria-hidden>↓</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
