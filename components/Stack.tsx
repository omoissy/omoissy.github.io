import { stack } from "@/content/site";

export function Stack() {
  return (
    <div className="grid gap-8 md:grid-cols-2 min-[1000px]:grid-cols-3">
      {stack.map((g) => (
        <div key={g.group}>
          <h3 className="text-[18px] font-bold">{g.group}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {g.items.map((i) => (
              <li key={i.label}>
                {i.to ? (
                  <a href={"#" + i.to} className="inline-block rounded bg-tag px-2.5 py-1 text-[14px] text-tag-ink hover:bg-teal hover:text-white">{i.label}</a>
                ) : (
                  <span className="inline-block rounded bg-tag px-2.5 py-1 text-[14px] text-tag-ink">{i.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
