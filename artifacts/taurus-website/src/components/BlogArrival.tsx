import { useEffect, useState } from "react";

const sections = new Map([
  ["/#macchine", "macchine"],
  ["/#telerilevamento", "telerilevamento"],
  ["/funzionalita#showcase", "showcase"],
  ["/funzionalita#nitrocrop-group", "nitrocrop-group"],
  ["/malattie", "malattie"],
]);
const labels = {
  it: [
    "Inviare al blog Taurus la conferma della visita?",
    "Se accetti, il blog collegherà al tuo account la sezione visualizzata e l’ora di questa visita per misurare l’interesse nei contenuti. Puoi continuare anche senza accettare.",
    "Non accetto",
    "Accetto",
  ],
  en: [
    "Send a visit confirmation to the Taurus blog?",
    "If you agree, the blog will link the section viewed and the time of this visit to your account to measure interest in its content. You can continue without agreeing.",
    "Decline",
    "Accept",
  ],
  es: [
    "¿Enviar al blog de Taurus la confirmación de la visita?",
    "Si aceptas, el blog asociará a tu cuenta la sección vista y la hora de esta visita para medir el interés en los contenidos. Puedes continuar sin aceptar.",
    "No acepto",
    "Acepto",
  ],
};
function route() {
  return (location.pathname.replace(/\/$/, "") || "/") + location.hash;
}
function readVisit() {
  const url = new URL(location.href);
  const visitRef = url.searchParams.get("taurus_visit");
  const path = route();
  const id = sections.get(path);
  if (
    !id ||
    !visitRef ||
    !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(visitRef)
  )
    return null;
  return { visitRef, id, path, expires: Date.now() + 1800000 };
}
async function confirmView(visitRef: string, path: string) {
  for (const delay of [0, 500, 1000, 2000]) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    try {
      const result = await fetch(
        "https://blog.taurusagsolution.com/api/corporate-arrivals",
        {
          method: "POST",
          credentials: "omit",
          referrerPolicy: "no-referrer",
          keepalive: true,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            visitRef,
            destination: "https://www.taurusagsolution.com" + path,
          }),
        },
      );
      if (result.ok || (result.status !== 404 && result.status < 500)) return;
    } catch {
      /* A new tab can load before the click has reached the blog. */
    }
  }
}

// One choice per referral. No cookies, local storage or cross-site account details.
export function BlogArrival({ lang }: { lang: keyof typeof labels }) {
  const [visit, setVisit] = useState(readVisit);
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const url = new URL(location.href);
    if (url.searchParams.has("taurus_visit")) {
      url.searchParams.delete("taurus_visit");
      history.replaceState(history.state, "", url.href);
    }
  }, []);
  useEffect(() => {
    if (!visit) return;
    const timer = window.setInterval(() => {
      if (route() !== visit.path || Date.now() >= visit.expires) {
        clearInterval(timer);
        setVisit(null);
        return;
      }
      if (!allowed || document.visibilityState !== "visible") return;
      const section = document.getElementById(visit.id);
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const top = Math.max(
        0,
        document.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
        rect.top,
      );
      const bottom = Math.min(innerHeight, rect.bottom);
      if (
        bottom - top < 32 ||
        !section.contains(
          document.elementFromPoint(innerWidth / 2, (top + bottom) / 2),
        )
      )
        return;
      clearInterval(timer);
      setVisit(null);
      void confirmView(visit.visitRef, visit.path);
    }, 300);
    return () => clearInterval(timer);
  }, [visit, allowed]);
  if (!visit || allowed) return null;
  const [title, text, decline, accept] = labels[lang];
  return (
    <aside
      aria-labelledby="visit-title"
      className="fixed bottom-3 right-3 z-[80] max-h-[75dvh] overflow-auto rounded-2xl border bg-white p-5 text-slate-900 shadow-xl"
      style={{
        position: "fixed",
        bottom: 12,
        right: 12,
        zIndex: 80,
        maxHeight: "75dvh",
        width: "min(26rem, calc(100vw - 1.5rem))",
      }}
    >
      <h2 id="visit-title" className="font-semibold">
        {title}
      </h2>
      <p className="my-3 text-sm leading-relaxed">{text}</p>
      <div className="flex gap-3">
        <button
          type="button"
          className="flex-1 rounded-full border border-green-800 px-2 py-3 text-sm font-semibold text-green-900"
          onClick={() => setVisit(null)}
        >
          {decline}
        </button>
        <button
          type="button"
          className="flex-1 rounded-full border border-green-800 px-2 py-3 text-sm font-semibold text-green-900"
          onClick={() => setAllowed(true)}
        >
          {accept}
        </button>
      </div>
    </aside>
  );
}
