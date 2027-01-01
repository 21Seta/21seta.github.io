"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CodeXml,
  Pause,
  Play,
  Mail,
  Menu,
  X,
  Plus,
  Moon,
  Sun,
  Activity,
  Link2,
  Check,
  ChevronsDownUp,
  ChevronsUpDown,
} from "lucide-react";
import Chat from "./chat";
import Contact from "./contact";
import type { Project, WorkList } from "./projects";
import {ProjectIcon} from "./project-icon";


function LinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M3.4 1h17.2A2.4 2.4 0 0 1 23 3.4v17.2a2.4 2.4 0 0 1-2.4 2.4H3.4A2.4 2.4 0 0 1 1 20.6V3.4A2.4 2.4 0 0 1 3.4 1ZM4.3 9.25h3.18v10.2H4.3zm1.6-5.09a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7Zm3.59 5.09v10.2h3.16v-5.04c0-1.33.25-2.62 1.9-2.62 1.62 0 1.65 1.52 1.65 2.7v4.96h3.17v-5.6c0-2.75-.59-4.86-3.8-4.86-1.54 0-2.57.85-3 1.65h-.05V9.25z"/>
    </svg>
  );
}

function GitHub() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .7a11.54 11.54 0 0 0-3.65 22.49c.58.1.79-.25.79-.56v-2.15c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.3-.52-1.48.12-3.07 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.78 0c2.2-1.5 3.17-1.19 3.17-1.19.64 1.59.24 2.77.12 3.07.74.81 1.19 1.85 1.19 3.11 0 4.45-2.71 5.42-5.29 5.7.42.36.79 1.06.79 2.15v3.19c0 .31.21.67.8.56A11.54 11.54 0 0 0 12 .7Z" />
    </svg>
  );
}

import TestingArt, { Margins } from "./testing-art";
import type { Profile } from "./profile";

function Motion({
  motionDefault,
  copy,
}: {
  motionDefault: boolean;
  copy: Profile;
}) {
  const [active, setActive] = useState(motionDefault);
  function apply(on: boolean) {
    document.documentElement.dataset.motion = on ? "on" : "off";
    window.dispatchEvent(new Event("seta-motion"));
    setActive(on);
  }
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let saved = null;
      try {
        saved = localStorage.getItem("seta-motion");
      } catch {}
      apply(saved ? saved === "on" : motionDefault || !pref.matches);
    }
    sync();
    pref.addEventListener("change", sync);
    return () => {
      pref.removeEventListener("change", sync);
      delete document.documentElement.dataset.motion;
    };
  }, [motionDefault]);
  function change() {
    try {
      localStorage.setItem("seta-motion", active ? "off" : "on");
    } catch {}
    apply(!active);
  }
  return (
    <button
      className="source motion-switch"
      type="button"
      onClick={change}
      aria-pressed={active}
      aria-label="Motion"
      title={active ? "Pause motion" : "Enable motion"}
    >
      {active ? <Pause size={16} /> : <Play size={16} />}
      {active ? copy.motionOn : copy.motionOff}
    </button>
  );
}

function watchTheme(update: () => void) {
  window.addEventListener("seta-theme", update);
  return () => window.removeEventListener("seta-theme", update);
}
function Theme() {
  const dark = useSyncExternalStore(
    watchTheme,
    () => document.documentElement.dataset.theme === "dark",
    () => true,
  );
  function change() {
    const mode = !dark ? "dark" : "light";
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem("portfolio-color", mode);
    } catch {}
    window.dispatchEvent(new Event("seta-theme"));
  }
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      className="mode"
      title={label}
      aria-label={label}
      onClick={change}
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

function External({
  link,
  style = "source",
}: {
  link: { label: string; url: string };
  style?: string;
}) {
  return (
    <a href={link.url} className={style} target="_blank" rel="noreferrer">
      {/^https?:\/\/(www\.)?github\.com\//i.test(link.url) ? (
        <GitHub />
      ) : /^https?:\/\/([a-z0-9-]+\.)?linkedin\.com\//i.test(link.url) ? (
        <LinkedIn />
      ) : (
        <Link2 size={17} />
      )}
      <span>{link.label}</span>
    </a>
  );
}
function Work({items,copy}:{items:Project[];copy:Profile}){
  const projects = items.filter((p) => !p.hidden);
  const hasDetails = (p: Project) =>
    !!(
      p.approach ||
      p.checks.length ||
      p.links.length ||
      p.tools.length
    );
  const [expanded, setExpanded] = useState<string[]>([]);
  const eligible = projects.filter(hasDetails);
  const all =
    eligible.length > 0 && eligible.every((p) => expanded.includes(p.id));
  if (!copy.showWork || !projects.length) return null;
  return (
    <section
      id="work"
      className="wrap work"
      aria-label={copy.workTitle || "Projects"}
    >
      <div className="section-top work-heading">
        <div className="heading-group">
          {copy.workTitle && <h2 id="work-title">{copy.workTitle}</h2>}
        </div>
        <div className="work-controls">
          
          {eligible.length > 0 && (
            <button
              className="expand"
              type="button"
              onClick={() => setExpanded(all ? [] : eligible.map((p) => p.id))}
            >
              {all ? (
                <ChevronsDownUp size={17} />
              ) : (
                <ChevronsUpDown size={17} />
              )}
              {all ? copy.collapse : copy.expand}
            </button>
          )}
        </div>
      </div>
      {projects.map((p) => {
        const open = expanded.includes(p.id);
        const tags = p.tools.map((tool) => <span key={tool}>{tool}</span>);
        const row = (
          <>
            <span className="symbol">
              <ProjectIcon icon={p.icon} />
            </span>
            <span className="project-text">
              <span>{p.title}</span>
              <span className="sub">{p.field}</span>
            </span>
            <span className="tech">
              {tags.slice(0, 3)}
              {tags.length > 3 && <span>+{tags.length - 3}</span>}
            </span>
            {hasDetails(p) && (
              <span className="plus">
                <Plus size={20} strokeWidth={1.8} />
              </span>
            )}
          </>
        );
        return (
          <article
            className={"project " + p.id + (open ? " expanded" : "")}
            key={p.id}
          >
            <h3>
              {hasDetails(p) ? (
                <button
                  className="project-line"
                  aria-expanded={open}
                  aria-controls={"details-" + p.id}
                  onClick={() =>
                    setExpanded(
                      open
                        ? expanded.filter((key) => key !== p.id)
                        : [...expanded, p.id],
                    )
                  }
                >
                  {row}
                </button>
              ) : (
                <span className="project-line">{row}</span>
              )}
            </h3>
            {hasDetails(p) && (
              <div
                id={"details-" + p.id}
                className="details"
                inert={!open}
                aria-hidden={!open}
              >
                <div>
                  <div className="detail-inner">
                    {tags.length > 0 && (
                      <div
                        className={
                          "tech" +
                          (tags.length > 3 ||
                          (!p.checks.length && !p.approach && !p.links.length)
                            ? " full-tags"
                            : "")
                        }
                      >
                        {tags}
                      </div>
                    )}
                    {p.approach && <p>{p.approach}</p>}
                    {!!p.checks.length && (
                      <ul>
                        {p.checks.map((c, i) => (
                          <li key={i}>
                            <Check size={16} />
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="project-actions">
                      {p.links.map((link, i) => (
                        <External key={i} link={link} />
                      ))}
                      
                    </div>
                  </div>
                </div>
              </div>
            )}
            <p className="print-only">{p.summary || p.field}</p>
          </article>
        );
      })}
    </section>
  );
}
export default function Portfolio({person,work}:{person:Profile;work:WorkList}){
  const hasWork =
    person.showWork && (work.items.some((p) => !p.hidden));
  const about = person.showAbout && Boolean(person.about);
  const skills = person.showToolkit && person.skills.length > 0;
  const workMenu = hasWork && !!person.workNav;
  const aboutMenu = (about || skills) && !!person.aboutNav;
  const contact = useRef<HTMLDialogElement>(null);
  const [question, setQuestion] = useState("");
  const [show, setShow] = useState(false);
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const github = "https://github.com/" + person.github;
  const links = [
    ...(person.github && person.githubLabel
      ? [{ url: github, label: person.githubLabel }]
      : []),
    ...person.links,
  ];
  const showContact = () => {
    setMenu(false);
    setShow(true);
  };
  useEffect(() => {
    if (!show || !contact.current) return;
    contact.current.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [show]);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div id="home" />
      {person.showArt && <Margins />}
      <header
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setMenu(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            setMenu(false);
            toggle.current?.focus();
          }
        }}
      >
        <div className="wrap bar">
          <a
            className="logo"
            href="#home"
            onClick={() => setMenu(false)}
            aria-label={person.brand + ", home"}
          >
            <CodeXml size={23} strokeWidth={2.35} aria-hidden="true" />
            <strong>{person.brand}</strong>
          </a>
          <nav id="nav" className={menu ? "visible" : ""} aria-label="Main">
            {workMenu && (
              <a href="#work" onClick={() => setMenu(false)}>
                {person.workNav}
              </a>
            )}
            {aboutMenu && (
              <a href="#about" onClick={() => setMenu(false)}>
                {person.aboutNav}
              </a>
            )}
          </nav>
          <Theme />
          {person.showContact && (
            <button className="pill dark" onClick={showContact}>
              <Mail size={17} />
              <span>{person.contact}</span>
            </button>
          )}
          {(aboutMenu || workMenu) && (
            <button
              ref={toggle}
              className="menu"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="nav"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          )}
        </div>
      </header>
      <main id="main">
        {person.showProfile && (
          <section className="hero wrap" aria-label={person.name || "Profile"}>
            <div className="intro">
              {(person.role) && (
                <p className="role">
                  {person.role && (
                    <>
                      <Activity size={20} strokeWidth={2.4} />
                      {person.role}
                    </>
                  )}
                  
                </p>
              )}
              {person.name && (
                <h1 id="name" className={person.name.length > 21 ? "long" : ""}>
                  {person.name}
                  <span>.</span>
                </h1>
              )}
              {person.intro && <p className="lead">{person.intro}</p>}
              {(links.length > 0) && (
                <div className="actions">
                  {links.map((link, i) => (
                    <External
                      link={link}
                      key={i}
                      style={"pill " + (i === 0 ? "primary" : "outline")}
                    />
                  ))}
                  
                </div>
              )}
              {links.map((link, i) => (
                <a className="print-only" key={i} href={link.url}>
                  {link.url}
                </a>
              ))}
            </div>
            {person.showArt && <TestingArt />}
          </section>
        )}
        <Work items={work.items} copy={person}/>
        {(about || skills) && (
          <section
            className={
              "wrap about" + (about && skills ? "" : " single-section")
            }
            id="about"
          >
            {about && (
              <div>
                <div className="heading-group">
                  {person.aboutTitle && <h2>{person.aboutTitle}</h2>}
                  
                </div>
                {person.about
                  .split(/\n+/)
                  .filter(Boolean)
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
              </div>
            )}
            {skills && (
              <div className="tools">
                <div className="heading-group">
                  {person.toolkitTitle && <h2>{person.toolkitTitle}</h2>}
                  
                </div>
                <dl>
                  {person.skills.map((s, i) => (
                    <div key={i}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </section>
        )}
      </main>
      {person.showFooter && (
        <footer className="wrap">
          <span>
            © {new Date().getFullYear()}{" "}
            {person.footer || (person.showProfile ? person.name : person.brand)}
          </span>
          <Motion motionDefault={false} copy={person} />
          {links.map((link, i) => (
            <External key={i} link={link} />
          ))}
          {person.showContact && (
            <button className="source" onClick={showContact}>
              <Mail size={17} />
              {person.contact}
            </button>
          )}
          
        </footer>
      )}
      {person.showChat && (
        <Chat
          person={person}
          items={work.items}
          contact={(text) => {
            setQuestion(text);
            showContact();
          }}
        />
      )}
      <dialog
        ref={contact}
        aria-labelledby="dialog-title"
        onClose={() => {
          setShow(false);
          setQuestion("");
        }}
        onClick={(e) => {
          if (e.target === contact.current) contact.current?.close();
        }}
      >
        <div className="modal-inner">
          <button
            className="close"
            aria-label="Close dialog"
            onClick={() => contact.current?.close()}
          >
            <X size={20} />
          </button>
          {show && (
            <Contact
              question={question}
              copy={person}
              onDone={() => contact.current?.close()}
            />
          )}
        </div>
      </dialog>
    </>
  );
}
