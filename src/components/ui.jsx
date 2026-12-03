import React from "react";
import { ChevronRight } from "lucide-react";
import { aniimo, regions, siteLastUpdated, statuses } from "../../data/content.js";
import { aniimoPath, localizedAniimoPath, hasLocalizedDetail, elementPath, regionPath, rolePath, stagePath, statusPath, isIndexableAniimo } from "../lib/routes.js";
import { messagesForPath } from "../../data/locales/index.js";

function uiMessages() {
  return messagesForPath(typeof window === "undefined" ? "/" : window.location.pathname).ui;
}

export function StatusBadge({ status }) {
  return <span className={`status status-${status.toLowerCase()}`}>{status}</span>;
}

export function AnswerStatus({ status = "Watchlist", checked, sourceType = "Source-aware review", next = "Check the linked source before acting." }) {
  return <section className="answer-status" aria-label="Answer status"><div className="answer-status-heading"><div><span className="eyebrow">Answer status</span><h2>{status}</h2></div><StatusBadge status={status} /></div><div className="answer-status-grid"><div><strong>Source</strong><span>{sourceType}</span></div><div><strong>Last checked</strong><span>{checked || siteLastUpdated}</span></div><div><strong>Next step</strong><span>{next}</span></div></div></section>;
}

export function EvidenceCard({ conclusion, status = "Watchlist", source, checked, next }) {
  return <section className="answer-status evidence-card" aria-label="Evidence summary"><div className="answer-status-heading"><div><span className="eyebrow">Evidence summary</span><h2>{conclusion}</h2></div><StatusBadge status={status} /></div><div className="answer-status-grid"><div><strong>Source</strong><a href={source} target="_blank" rel="noreferrer">Open source</a></div><div><strong>Last checked</strong><span>{checked || siteLastUpdated}</span></div><div><strong>Next step</strong><span>{next || "Check the linked source before acting."}</span></div></div></section>;
}

export function FreshnessNotice({ subject, checked, sourceType = "Official source review", message }) {
  return <p className="small freshness-notice"><strong>{subject}:</strong> checked {checked || siteLastUpdated} against {sourceType}. {message}</p>;
}

export function LaunchStatusPanel({ entries, title = "Launch Status" }) {
  const ui = uiMessages();
  return (
    <section className="launch-status-panel" aria-label={title}>
      <div className="launch-status-heading">
        <h2>{title}</h2>
        <span>{ui.officialOnly}</span>
      </div>
      <div className="launch-status-grid">
        {entries.map((entry) => (
          <article key={entry.id}>
            <div className="launch-status-label">
              <h3>{entry.label}</h3>
              <StatusBadge status={entry.status} />
            </div>
            <p>{entry.value}</p>
            <p className="small">{ui.checked} {entry.lastChecked}</p>
            <p className="small">{entry.note}</p>
            <a className="text-link" href={entry.source} target="_blank" rel="noreferrer">
              {ui.checkSource} <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TaxonomyLinks({ navigate }) {
  const sourced = aniimo.filter(isIndexableAniimo);
  const elementNames = [...new Set(sourced.flatMap((item) => item.elements))];
  const roleNames = [...new Set(sourced.map((item) => item.role))];
  const stageNames = [...new Set(sourced.map((item) => item.stage))].filter(stage => stage !== "Unverified");
  const statusNames = [...new Set(sourced.map((item) => item.status))];

  return (
    <div className="taxonomy-links">
      {elementNames.map((item) => (
        <a key={item} href={elementPath(item)} onClick={(event) => navigate(event, elementPath(item))}>
          {item} Aniimo
        </a>
      ))}
      {roleNames.map((item) => (
        <a key={item} href={rolePath(item)} onClick={(event) => navigate(event, rolePath(item))}>
          {item} Aniimo
        </a>
      ))}
      {stageNames.map((item) => (
        <a key={item} href={stagePath(item)} onClick={(event) => navigate(event, stagePath(item))}>
          {item}
        </a>
      ))}
      {statusNames.map((item) => (
        <a key={item} href={statusPath(item)} onClick={(event) => navigate(event, statusPath(item))}>
          {item} Data
        </a>
      ))}
    </div>
  );
}

export function CreatureImage({ item, large = false }) {
  return item.image ? (
    <img className={`creature-image ${large ? "large" : ""}`} src={item.image} alt={`${item.name} Aniimo`} width={large ? 148 : 86} height={large ? 148 : 86} loading={large ? "eager" : "lazy"} decoding="async" />
  ) : (
    <div className={`creature-mark ${large ? "large" : ""}`} role="img" aria-label={`${item.name}: illustration awaiting verification`}>{item.name.slice(0, 1)}</div>
  );
}

export function RegionImage({ region, compact = false }) {
  return region.image ? (
    <img className={`region-image ${compact ? "compact-map" : ""}`} src={region.image} alt={`${region.name} region`} width={compact ? 260 : 640} height={compact ? 168 : 360} loading="lazy" decoding="async" />
  ) : (
    <div className={`region-map ${compact ? "compact-map" : ""}`}><span>{region.name}</span></div>
  );
}

export function QuickCard({ icon, title, text, href, navigate }) {
  return (
    <a className="quick-card" href={href} onClick={(event) => navigate(event, href)}>
      {React.cloneElement(icon, { size: 22 })}
      <h2>{title}</h2>
      <p>{text}</p>
    </a>
  );
}

export function SectionTitle({ icon, kicker, title, as: Heading = "h2" }) {
  return (
    <div className="section-title">
      <span>{React.cloneElement(icon, { size: 18 })} {kicker}</span>
      <Heading>{title}</Heading>
    </div>
  );
}

export function Select({ label, value, onChange, options }) {
  return (
    <label className="select-field">
      <span>{label}</span>
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export function GuideItem({ title, text }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export function FaqBlock({ items }) {
  const ui = uiMessages();
  return (
    <section className="faq-block">
      <h2>{ui.faq}</h2>
      <div className="faq-list">
        {items.map(([question, answer]) => (
          <article key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function InfoPanel({ title, rows }) {
  return (
    <article className="info-panel">
      <h2>{title}</h2>
      <dl>
        {rows.map(([label, value]) => (
          <React.Fragment key={`${label}-${value}`}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </React.Fragment>
        ))}
      </dl>
    </article>
  );
}

export function EditorialBlock({ title, items }) {
  return (
    <section className="editorial-block">
      <h2>{title}</h2>
      <div className="guide-columns">
        {items.map(([heading, text]) => (
          <GuideItem key={heading} title={heading} text={text} />
        ))}
      </div>
    </section>
  );
}

export function SeoGuideBlock({ items, compact = false }) {
  return (
    <div className={`seo-guide ${compact ? "seo-guide-compact" : ""}`}>
      {items.map((item) => (
        <article key={item.title}>
          <h2>{item.title}</h2>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function SourcePanel({ source, status, checked, scope }) {
  const ui = uiMessages();
  return (
    <article className="info-panel source-panel">
      <h2>{ui.officialSource}</h2>
      <p>{scope ? `Reviewed scope: ${scope}. Other fields remain unverified.` : statuses[status]}</p>
      <dl>
        <dt>{ui.status}</dt>
        <dd>{status}</dd>
        <dt>{ui.lastUpdated}</dt>
        <dd>{checked || siteLastUpdated}</dd>
      </dl>
      <a className="text-link" href={source} target="_blank" rel="noreferrer">
        {ui.visitSource} <ChevronRight size={16} />
      </a>
    </article>
  );
}

export function RelatedAniimo({ title, items, navigate, localized = false }) {
  if (!items.length) return null;

  return (
    <section className="related-section">
      <h2>{title}</h2>
      <div className="related-grid">
        {items.map((item) => (
          <a className="related-card" key={item.id} href={localized && hasLocalizedDetail(item) ? localizedAniimoPath(item) : aniimoPath(item)} onClick={(event) => navigate(event, localized && hasLocalizedDetail(item) ? localizedAniimoPath(item) : aniimoPath(item))}>
            <span className="related-mark">{item.no}</span>
            <strong>{item.name}</strong>
            <span>{item.element} / {item.role}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function RelatedRegions({ currentRegion, navigate }) {
  const ui = uiMessages();
  const items = regions.filter((region) => region.name === currentRegion);
  if (!items.length) return null;

  return (
    <section className="related-section">
      <h2>{ui.relatedRegion}</h2>
      <div className="region-grid">
        {items.map((region) => (
          <article className="region-card" key={region.id}>
            <RegionImage region={region} />
            <h3>{region.name}</h3>
            <p>{region.theme}</p>
            <a className="text-link" href={regionPath(region)} onClick={(event) => navigate(event, regionPath(region))}>
              {ui.viewRegion} <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
