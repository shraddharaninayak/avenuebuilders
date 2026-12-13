import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import { calcLoan, formatINR, formatINRShort } from '../utils/emi.js';

const LIMITS = {
  amount: { min: 100000, max: 100000000, step: 50000 },
  rate: { min: 5, max: 15, step: 0.05 },
  years: { min: 1, max: 30, step: 1 },
};
const clamp = (v, { min, max }) => Math.min(max, Math.max(min, v));

function NumField({ id, label, unit, prefix, value, limits, onChange, format = (v) => String(v), scale }) {
  const [text, setText] = useState(format(value));
  const [focus, setFocus] = useState(false);
  useEffect(() => { if (!focus) setText(format(value)); }, [value, focus]); // eslint-disable-line react-hooks/exhaustive-deps
  const pct = ((value - limits.min) / (limits.max - limits.min)) * 100;
  return (
    <div className="calc__field">
      <div className="calc__row">
        <label htmlFor={`${id}-n`}>{label}</label>
        <span className="calc__num">{prefix && <span>{prefix}</span>}
          <input id={`${id}-n`} inputMode="decimal" value={text} aria-label={`${label} (${unit})`}
            onFocus={() => setFocus(true)}
            onChange={(e) => { setText(e.target.value); const n = parseFloat(e.target.value.replace(/,/g, '')); if (!Number.isNaN(n)) onChange(clamp(n, limits)); }}
            onBlur={() => { setFocus(false); setText(format(value)); }} />
          <span>{unit}</span></span>
      </div>
      <input type="range" id={id} {...limits} value={value} style={{ '--pct': `${pct}%` }} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
      <div className="calc__scale"><span>{scale[0]}</span><span>{scale[1]}</span></div>
    </div>
  );
}

const C = 2 * Math.PI * 40;

export default function LoanCalculator() {
  usePage({ title: 'Home Loan EMI Calculator | The Avenue Builders & Developers', description: 'Estimate your monthly EMI, total interest and total payment for a home loan. Indicative figures; actual terms depend on the lender.' });
  const [amount, setAmount] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const r = useMemo(() => calcLoan({ principal: amount, annualRate: rate, years }), [amount, rate, years]);
  const principalPct = r.totalPayment ? (amount / r.totalPayment) * 100 : 100;
  const pLen = (principalPct / 100) * C;

  return (
    <>
      <PageHero eyebrow="Home loan calculator" title="Plan your home loan with clarity." lead="Adjust the amount, rate and tenure to see your monthly EMI and the full cost of the loan." crumbs={[{ label: 'Loan Calculator' }]} />
      <section className="section">
        <div className="container calc">
          <div>
            <NumField id="amount" label="Loan amount" prefix="₹" unit="" value={amount} limits={LIMITS.amount} onChange={setAmount} format={(v) => new Intl.NumberFormat('en-IN').format(v)} scale={['₹1 L', '₹10 Cr']} />
            <NumField id="rate" label="Interest rate" unit="% p.a." value={rate} limits={LIMITS.rate} onChange={setRate} format={(v) => String(+v.toFixed(2))} scale={['5%', '15%']} />
            <NumField id="years" label="Loan tenure" unit="years" value={years} limits={LIMITS.years} onChange={setYears} scale={['1 yr', '30 yrs']} />
            <p className="note">Indicative only. Actual interest rate, eligibility, processing fees and loan terms are set by the lender and may differ. Please confirm with your bank or financial institution.</p>
          </div>
          <div className="result on-dark" aria-live="polite">
            <span className="eyebrow">Monthly EMI</span>
            <div className="result__emi">{formatINR(r.emi)}</div>
            <div className="result__chart">
              <svg className="donut" viewBox="0 0 100 100" role="img" aria-label={`Principal ${principalPct.toFixed(0)} percent, interest ${(100 - principalPct).toFixed(0)} percent of total payment`}>
                <circle cx="50" cy="50" r="40" style={{ stroke: 'var(--line-on-dark)' }} />
                <circle cx="50" cy="50" r="40" style={{ stroke: 'var(--color-accent)' }} strokeDasharray={`${pLen} ${C}`} />
              </svg>
              <ul className="legend">
                <li><i style={{ background: 'var(--color-accent)' }} /><strong>Principal</strong><small>{formatINR(amount)} · {principalPct.toFixed(1)}%</small></li>
                <li><i style={{ background: 'var(--line-on-dark)' }} /><strong>Interest</strong><small>{formatINR(r.totalInterest)} · {(100 - principalPct).toFixed(1)}%</small></li>
              </ul>
            </div>
            <dl className="sum">
              <div><dt>Principal amount</dt><dd>{formatINRShort(amount)}</dd></div>
              <div><dt>Total interest payable</dt><dd>{formatINR(r.totalInterest)}</dd></div>
              <div><dt>Total payment</dt><dd>{formatINR(r.totalPayment)}</dd></div>
              <div><dt>Number of instalments</dt><dd>{r.n}</dd></div>
            </dl>
            <p style={{ marginTop: '2rem' }}><Link className="btn" to="/contact">Speak to an advisor</Link></p>
          </div>
        </div>

        <div className="container workings">
          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: '1.25rem' }}>How it is calculated</h2>
          <p className="formula" role="math" aria-label="EMI equals P times r times one plus r to the power n, divided by one plus r to the power n minus one">EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1)</p>
          <dl className="dl" style={{ marginTop: '1.5rem' }}>
            <div><dt>P</dt><dd>Principal = {formatINR(amount)}</dd></div>
            <div><dt>r</dt><dd>Monthly rate = {rate}% ÷ 12 ÷ 100 = {(r.r * 100).toFixed(4)}% per month</dd></div>
            <div><dt>n</dt><dd>Instalments = {years} × 12 = {r.n} months</dd></div>
            <div><dt>EMI</dt><dd>{formatINR(r.emi)} per month</dd></div>
          </dl>
          <details className="sched-wrap">
            <summary>Year-wise repayment schedule</summary>
            <div style={{ overflowX: 'auto' }}>
              <table className="sched">
                <caption className="sr-only">Principal and interest paid each year, with closing balance</caption>
                <thead><tr><th scope="col">Year</th><th scope="col">Principal paid</th><th scope="col">Interest paid</th><th scope="col">Balance</th></tr></thead>
                <tbody>{r.schedule.map((y) => <tr key={y.year}><td>{y.year}</td><td>{formatINR(y.principal)}</td><td>{formatINR(y.interest)}</td><td>{formatINR(y.balance)}</td></tr>)}</tbody>
              </table>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
