"use client";
import { useEffect, useRef, useState } from "react";
import {
  MessageCircleMore,
  Mail,
  Send,
  X,
  Link2,
  MessageSquareText,
} from "lucide-react";
import type { Profile } from "./profile";
import type { Project } from "./projects";

type Reply = { text: string; links?: Project["links"]; projects?: Project[] };
type Turn = { question: string; reply: Reply };
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const strings = {
  en: {
    about: "About",
    work: "Projects",
    skills: "Skills",
    hello: "Hi! Ask me about the profile, projects or tools on this site.",
    ask: "Ask a question…",
    send: "Ask",
    close: "Close chat",
    email: "Open Gmail",
    form: "Contact form",
    none: "I couldn't find that in the portfolio.",
    reach: "You can send this question directly below.",
    draft: "Review your question in Gmail before sending.",
    choose: "Select a project for details.",
    subject: "Portfolio question",
    language: "ქართული",
    clear: "Clear chat",
  },
  ka: {
    about: "ბიოგრაფია",
    work: "პროექტები",
    skills: "უნარები",
    hello: "გამარჯობა! მკითხე ბიოგრაფიის, პროექტების ან უნარების შესახებ.",
    ask: "დასვი კითხვა…",
    send: "კითხვა",
    close: "ჩატის დახურვა",
    email: "Gmail-ის გახსნა",
    form: "საკონტაქტო ფორმა",
    none: "პორტფოლიოში ამ კითხვაზე პასუხი ვერ ვიპოვე.",
    reach: "შეგიძლია კითხვა პირდაპირ გაუგზავნო გვერდის ავტორს.",
    draft: "გაგზავნამდე წერილს Gmail-ში გადახედავ.",
    choose: "დეტალებისთვის აირჩიე პროექტი.",
    subject: "კითხვა პორტფოლიოს შესახებ",
    language: "English",
    clear: "ჩატის გასუფთავება",
  },
};
type Language = keyof typeof strings;
type Topic = "about" | "work" | "skills";

function answer(
  question: string,
  p: Profile,
  projects: Project[],
  lang: Language,
  topic?: Topic,
): Reply {
  const q = normalize(question),
    c = strings[lang];
  const direct = !!p.chatEmail || p.showContact;
  const fallback = {
    text: [c.none, direct ? c.reach : ""].filter(Boolean).join(" "),
  };
  const info = [
    p.showProfile && [p.name, p.role].filter(Boolean).join(" · "),
    p.showProfile && p.intro,
    p.showAbout && p.about,
  ]
    .filter(Boolean)
    .join("\n\n");
  const skills = p.showToolkit ? p.skills : [];
  const detail = (project: Project) => ({
    text: [
      project.title,
      project.field,
      project.tools.join(" · "),
      project.approach,
      ...project.checks.map((s) => "• " + s),
    ]
      .filter(Boolean)
      .join("\n\n"),
    links: project.links,
  });
  const choices = (list: Project[]) =>
    list.length ? { text: c.choose, projects: list } : fallback;
  if (!topic) {
    const named =
      projects.find((item) => normalize(item.title) === q) ??
      projects.find((item) => {
        const name = normalize(item.title);
        return name.length > 2 && (" " + q + " ").includes(" " + name + " ");
      });
    if (named) return detail(named);
    if (
      /gmail|contact|reach|email|e mail|hire|price|salary|available|availability|კონტაქტ|დაკავშირ|გაგზავ|მეილ|ფოსტ|მიწერ|დავუკავშირ|დაგიკავშირ|ხელფას|ფასი|დაქირავ/.test(
        q,
      )
    )
      return direct ? { text: c.reach } : fallback;
    if (/github|git hub|გითჰაბ|social links|linkedin|linked in|ლინკდინ|ლინქდინ/.test(q)) {
      const links = [
        ...(p.github && p.githubLabel
          ? [{ label: p.githubLabel, url: "https://github.com/" + p.github }]
          : []),
        ...p.links,
      ];
      if (/linkedin|linked in|ლინკდინ|ლინქდინ/.test(q)) {
        const linked = links.filter((l) => /^https?:\/\/([a-z0-9-]+\.)?linkedin\.com\//i.test(l.url));
        if (!linked.length || (!p.showProfile && !p.showFooter)) return fallback;
        return { text: lang === "ka" ? "LinkedIn-ის პროფილი" : "LinkedIn profile", links: linked };
      }
      return (p.showProfile || p.showFooter) && links.length
        ? { text: lang === "ka" ? "პროფილის ბმულები" : "Profile links", links }
        : fallback;
    }
    const keywords = q
      .split(" ")
      .filter(
        (word) =>
          word.length >= 3 &&
          ![
            "the",
            "and",
            "for",
            "are",
            "you",
            "his",
            "how",
            "what",
            "can",
            "does",
            "about",
            "work",
            "project",
            "tests",
            "მომიყევი",
            "შესახებ",
          ].includes(word),
      );
    const hits = projects.filter((item) =>
      keywords.some((word) =>
        [item.title, ...item.tools].some((s) =>
          normalize(s).split(" ").includes(word),
        ),
      ),
    );
    if (
      /project|portfolio|selected work|your work|his work|example|experience|worked|work samples|პროექტ|ნამუშევ|პორტფოლიო|გამოცდილ|სამუშაო|მუშაობ|^work$|^work experience$/.test(
        q,
      )
    ) {
      if (hits.length === 1) return detail(hits[0]);
      return choices(hits.length ? hits : projects);
    }
    const tools = skills.filter((s) =>
      keywords.some((word) =>
        normalize(s.label + " " + s.value)
          .split(" ")
          .includes(word),
      ),
    );
    if (tools.length)
      return {
        text: tools.map((s) => s.label + " · " + s.value).join("\n"),
        projects: hits,
      };
    if (hits.length) return hits.length === 1 ? detail(hits[0]) : choices(hits);
    if (
      /skill|tool|stack|technolog|programming|languages|selenium|automation|java|უნარ|ინსტრუმენტ|ტექნოლოგ|ხელსაწყო|ავტომატიზ|პროგრამირ/.test(
        q,
      )
    )
      topic = "skills";
    else if (
      /about|who is|who are|what do you do|what does he do|what is your job|what does .* do|yourself|bio|profile|background|profession|ვინ არის|ვინ ხარ|ვინაა|რას აკეთებ|პროფილ|შესახებ|ბიოგრაფ|პროფესი|^giorgi$|^გიორგი$/.test(
        q,
      )
    )
      topic = "about";
    else if (/^(hi|hello|hey|გამარჯობა|სალამი|გამარჯობათ)$/.test(q))
      return { text: c.hello };
  }
  if (topic === "work") return choices(projects);
  if (topic === "about" && info) return { text: info };
  if (topic === "skills" && skills.length)
    return { text: skills.map((s) => s.label + " · " + s.value).join("\n\n") };
  return fallback;
}

export default function Chat({
  person: p,
  items,
  contact,
}: {
  person: Profile;
  items: Project[];
  contact: (question: string) => void;
}) {
  const [lang, setLang] = useState<Language>("en");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  function openChat() {
    const dialog = modal.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    field.current?.focus({ preventScroll: true });
  }

  // A shared #chat link can be opened directly or from the same page.
  useEffect(() => {
    function followLink() {
      if (window.location.hash === "#chat") openChat();
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  const c = strings[lang];
  const projects = p.showWork ? items.filter((item) => !item.hidden) : [];
  const topics: Topic[] = [];
  if (
    (p.showProfile && (p.name || p.role || p.intro)) ||
    (p.showAbout && p.about)
  )
    topics.push("about");
  if (projects.length) topics.push("work");
  if (p.showToolkit && p.skills.length) topics.push("skills");
  function ask(raw: string, topic?: Topic) {
    const question = raw.trim();
    if (!question) return;
    const language = /[ა-ჰ]/.test(question) ? "ka" : lang;
    setLang(language);
    const reply = answer(question, p, projects, language, topic);
    setTurns((old) => [...old.slice(-19), { question, reply }]);
    setDraft("");
  }
  useEffect(() => {
    const box = history.current;
    if (!box) return;
    const last = box.lastElementChild;
    box.scrollTop = last instanceof HTMLElement ? last.offsetTop : 0;
  }, [turns]);
  const message = draft.trim() || turns.at(-1)?.question || "";
  const gmail =
    "https://mail.google.com/mail/?" +
    new URLSearchParams({
      view: "cm",
      fs: "1",
      to: p.chatEmail,
      su: [p.brand, c.subject].filter(Boolean).join(" · "),
      body: message,
    }).toString();
  return (
    <>
      <button
        type="button"
        className="chat-launch primary"
        title={p.chatTitle}
        aria-label={p.chatTitle}
        aria-haspopup="dialog"
        aria-controls="seta-chat"
        onClick={openChat}
      >
        <MessageCircleMore size={21} />
        <span>{p.chatTitle}</span>
      </button>
      <dialog
        ref={modal}
        id="seta-chat"
        className="site-chat"
        onClose={() => {
          if (window.location.hash === "#chat") {
            window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
          }
        }}
        lang={lang}
        aria-labelledby="chat-name"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="chat-panel">
          <div className="chat-top">
            <MessageCircleMore size={22} />
            <strong id="chat-name">{p.chatTitle}</strong>
            <button
              className="chat-lang"
              type="button"
              title={c.language}
              aria-label={c.language}
              onClick={() => setLang(lang === "ka" ? "en" : "ka")}
            >
              {lang === "ka" ? "EN" : "ქარ"}
            </button>
            <button
              className="edit-key"
              type="button"
              aria-label={c.close}
              onClick={() => modal.current?.close()}
            >
              <X size={19} />
            </button>
          </div>
          <div
            ref={history}
            className="chat-history"
            role="log"
            aria-live="polite"
          >
            <p className="chat-response">{c.hello}</p>
            {turns.map(({ question, reply }, i) => (
              <div className="chat-turn" key={i}>
                <p className="chat-question">{question}</p>
                <div className="chat-response">
                  {reply.text}
                  {reply.links?.map((link, k) => (
                    <a key={k} href={link.url} target="_blank" rel="noreferrer">
                      <Link2 size={16} />
                      {link.label}
                    </a>
                  ))}
                  {reply.projects?.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      className="chat-project"
                      onClick={() => ask(project.title)}
                    >
                      <b>{project.title}</b>
                      <span>{project.field}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="chat-tools">
            <div className="chat-topics">
              {topics.map((t) => (
                <button type="button" key={t} onClick={() => ask(c[t], t)}>
                  {c[t]}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(draft);
                field.current?.focus();
              }}
            >
              <input
                ref={field}
                value={draft}
                maxLength={600}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={c.ask}
                aria-label={c.ask}
                autoComplete="off"
              />
              <button
                type="submit"
                aria-label={c.send}
                disabled={!draft.trim()}
              >
                <Send size={17} />
              </button>
            </form>
            {(p.chatEmail || p.showContact) && (
              <div className="chat-reach">
                {p.chatEmail && (
                  <a
                    href={gmail}
                    target="_blank"
                    rel="noreferrer"
                    title={c.draft}
                  >
                    <Mail size={16} />
                    {c.email}
                  </a>
                )}
                {p.showContact && (
                  <button
                    type="button"
                    onClick={() => {
                      modal.current?.close();
                      contact(message);
                    }}
                  >
                    <MessageSquareText size={16} />
                    {c.form}
                  </button>
                )}
              </div>
            )}
            {p.chatEmail && <p className="chat-note">{c.draft}</p>}
            {turns.length > 0 && (
              <button
                className="chat-clear"
                type="button"
                onClick={() => {
                  setTurns([]);
                  setDraft("");
                  field.current?.focus();
                }}
              >
                {c.clear}
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
