import { plans, perWeek } from '@/config/plans';
import { waLink } from '@/config/site';

const shared = ['40,000+ live channels and 200,000+ VOD', '4K and Full HD with TV guide', 'Fire TV, smart TV, box, phone, computer', 'Free trial first, 24/7 WhatsApp help', '5-day refund for faults we cannot fix'];

export default function PlanCards() {
  return (
    <div className="lk-plans">
      {plans.map((p) => (
        <article key={p.id} className={`lk-plan-card${p.featured ? ' lk-plan-main' : ''}`}>
          <h3>{p.name}</h3>
          <p className="lk-plan-len">{p.months} months on one screen</p>
          <p className="lk-plan-total">C${p.prices[0]} <span>CAD total</span></p>
          <p className="lk-plan-week">about C${perWeek(p.prices[0], p.weeks)} per week</p>
          <p className="lk-plan-note">{p.note}</p>
          <ul className="lk-plan-screens">
            <li><span>2 screens</span> <strong>C${p.prices[1]}</strong></li>
            <li><span>3 screens</span> <strong>C${p.prices[2]}</strong></li>
          </ul>
          <ul className="lk-plan-facts">{shared.map((f) => <li key={f}>{f}</li>)}</ul>
          <a className={p.featured ? 'lk-btn' : 'lk-btn lk-btn-quiet'} href={waLink(`Hi, I want the ${p.name} (${p.months} months). Screens (1, 2 or 3): `)} target="_blank" rel="noopener">Get started</a>
        </article>
      ))}
    </div>
  );
}
