'use client';

import { areaLabel, personName } from '../model';
import { WEEK, TEAM } from '../seed';
import { useDeskState } from '../store';
import { FilterNote, PageHead, useCopy, useLang } from '../ui';

const FUNNEL = ['inquiries', 'qualified', 'viewings', 'negotiating', 'deals'] as const;
const COLORS = ['#e5e5e5', '#d4d4d4', '#a3a3a3', '#525252', '#171717'];

export function ReportScreen() {
  const { assignee } = useDeskState();
  const lang = useLang();
  const c = useCopy();
  const agent = WEEK.byAgent.find((item) => item.id === assignee);
  const source = assignee !== 'all' && agent ? agent : WEEK;
  const rows = FUNNEL.map((key) => ({ key, label: c.report[key], value: source[key] }));
  const max = rows[0]?.value || 1;
  const rate = source.inquiries ? Math.round((source.deals / source.inquiries) * 1000) / 10 : 0;
  const areaMax = Math.max(...WEEK.byArea.map((item) => item.n));

  return (
    <div>
      <PageHead kicker={c.report.kicker} title={c.report.title} lede={c.report.lede} pro />
      <FilterNote />
      <div className="desk-report">
        <section className="desk-card desk-card-pad">
          <h2 className="desk-section-title">{c.report.funnel}</h2>
          <ol className="desk-funnel">
            {rows.map((row, index) => {
              const width = 46 + (row.value / max) * 54;
              const ink = index >= 2;
              return (
                <li key={row.key}>
                  <div className="desk-funnel-bar" style={{ width: `${width}%`, background: COLORS[index], color: ink ? '#fff' : '#171717' }}>
                    <span>{row.label}</span>
                    <strong>{row.value}</strong>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="desk-muted" style={{ marginTop: 14 }}>{c.report.rate}: {rate}%</p>
        </section>
        <section className="desk-card desk-card-pad">
          <h2 className="desk-section-title">{c.report.byArea}</h2>
          <div className="desk-bars">
            {WEEK.byArea.map((item) => (
              <div key={item.area} className="desk-bar-row">
                <span>{areaLabel(item.area, lang)}</span>
                <span className="desk-bar"><span style={{ width: `${(item.n / areaMax) * 100}%`, background: '#171717' }} /></span>
                <span>{item.n}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="desk-card desk-table-wrap" style={{ marginTop: 16 }}>
        <table className="desk-table">
          <thead>
            <tr>
              <th>{c.agent}</th>
              {FUNNEL.map((key) => (
                <th key={key}>{c.report[key]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WEEK.byAgent.map((item) => {
              const member = TEAM.find((person) => person.id === item.id);
              const on = assignee === item.id;
              return (
                <tr key={item.id} className={on ? 'is-alert' : undefined}>
                  <td>{member ? personName(member, lang) : item.id}</td>
                  {FUNNEL.map((key) => (
                    <td key={key}>{item[key]}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
