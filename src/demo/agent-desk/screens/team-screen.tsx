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
      <div className="desk-grid-2">
        {TEAM.map((member) => {
          const open = state.leads.filter((lead) => lead.agentId === member.id && openLead(lead)).length;
          const won = state.leads.filter((lead) => lead.agentId === member.id && lead.stage === 'won').length;
          const viewings = state.appointments.filter((item) => {
            if (item.agentId !== member.id) return false;
            const day = dayKey(item.at);
            return day >= '2026-12-08' && day <= DEMO_DAY;
          }).length;
          const active = state.assignee === member.id;
          return (
            <article key={member.id} className="desk-card desk-card-pad desk-stack" style={active ? { boxShadow: 'inset 0 0 0 1px #8a7049' } : undefined}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span className="desk-avatar" aria-hidden="true">{(lang === 'my' ? member.nameMy : member.nameEn).slice(0, 1)}</span>
                <div>
                  <h2>{personName(member, lang)}</h2>
                  <p className="desk-meta">{lang === 'my' ? member.roleMy : member.roleEn}</p>
                </div>
              </div>
              <p>{lang === 'my' ? member.focusMy : member.focusEn}</p>
              <p className="desk-kicker">{c.team.now}</p>
              <div className="desk-team">
                <Stat label={c.team.open} value={open} />
                <Stat label={c.team.viewings} value={viewings} />
                <Stat label={c.team.won} value={won} />
              </div>
              <button
                type="button"
                className="desk-btn"
                onClick={() => {
                  setAssignee(member.id);
                  router.push('/demo/agent-desk/crm');
                }}
              >
                {c.team.openPipeline}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <p>
      <span className="desk-num" style={{ fontSize: '1.8rem', display: 'block' }}>{value}</span>
      <span className="desk-meta">{label}</span>
    </p>
  );
}
