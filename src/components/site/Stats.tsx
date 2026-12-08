import { STATS } from "@/data/site";

export default function Stats() {
  return (
    <div className="shell">
      <ul className="stats" aria-label="At a glance">
        {STATS.map((stat) => (
          <li className="stat" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
