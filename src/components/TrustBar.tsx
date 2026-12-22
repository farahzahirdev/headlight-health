import { CoinIcon, HeartIcon, ShieldIcon, StarIcon } from "@/components/Icons";
import { PAGE } from "@/content/copy";

const icons = [ShieldIcon, StarIcon, CoinIcon, HeartIcon] as const;

export default function TrustBar() {
  return (
    <section className="trust" aria-label="Why people choose Headlight">
      <ul className="wrap trust-list">
        {PAGE.trust.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item.title}>
              <Icon className="trust-icon" />
              <div>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
