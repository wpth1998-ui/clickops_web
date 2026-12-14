'use client';

import { useRouter } from 'next/navigation';
import { DEMO_DAY, dayKey, personName } from '../model';
import { openLead } from '../logic';
import { useDeskState, setAssignee } from '../store';
import { TEAM } from '../seed';
import { PageHead, useCopy, useLang } from '../ui';

export function TeamScreen() {
  const state = useDeskState();
  const lang = useLang();
  const c = useCopy();
  const router = useRouter();

  return (
    <div>
      <PageHead kicker={c.team.kicker} title={c.team.title} lede={c.team.lede} pro />
      <div className="desk-table-wrap">
        <table className="desk-table">
          <thead>
            <tr>
              <th>{c.agent}</th>
              <th>{c.note}</th>
              <th>{c.area}</th>
              <th>{c.team.open}</th>
              <th>{c.team.viewings}</th>
              <th>{c.team.won}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {TEAM.map((member) => {
              const open = state.leads.filter((lead) => lead.agentId === member.id && openLead(lead)).length;
              const won = state.leads.filter((lead) => lead.agentId === member.id && lead.stage === 'won').length;
              const viewings = state.appointments.filter((item) => {
                if (item.agentId !== member.id) return false;
                const day = dayKey(item.at);
                return day >= '2026-12-08' && day <= DEMO_DAY;
              }).length;
              return (
                <tr key={member.id}>
                  <td data-role="name">
                    {personName(member, lang)}
                    <span className="desk-meta desk-m-only">{lang === 'my' ? member.focusMy : member.focusEn} · {c.team.open} {open}</span>
                  </td>
                  <td data-role="hide">{lang === 'my' ? member.roleMy : member.roleEn}</td>
                  <td data-role="hide">{lang === 'my' ? member.focusMy : member.focusEn}</td>
                  <td data-role="hide">{open}</td>
                  <td data-role="hide">{viewings}</td>
                  <td data-role="badge">{won}</td>
                  <td data-role="hide">
                    <button
                      type="button"
                      className="desk-btn desk-btn-tiny"
                      onClick={() => {
                        setAssignee(member.id);
                        router.push('/demo/agent-desk/crm');
                      }}
                    >
                      {c.team.openPipeline}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
