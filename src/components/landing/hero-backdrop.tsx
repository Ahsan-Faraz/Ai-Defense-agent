import { PauseWhenHidden } from "@/components/shared/pause-when-hidden";

/**
 * Hero background — "the traffic stream".
 * Rows of real-looking network log lines drift past; attacks hidden in the stream are
 * caught (lit red) and redacted (blacked out) on a loop, while a scan line sweeps the field.
 * Pure CSS transforms for movement; pauses when off screen.
 */

const benign = [
  "10.30.0.12 → records-db:5432 · query ok",
  "GET /api/records/2291 200 · 41 ms",
  "auth-svc · sign-in ok · user=nurse.ali",
  "DNS A records-api.lab → 10.30.0.12",
  "10.10.0.5 → edge-proxy:443 · TLS 1.3",
  "flow closed · 18.2 kB · 0.4 s",
  "GET /health 200",
  "agent-runner · tool=search_records · allowed",
  "audit-log · write ok · 212 B",
  "POST /api/session 201",
  "ntp sync · drift 0.8 ms",
  "edge-proxy → auth-svc:8443 · ok",
  "GET /static/app.js 304",
  "records-api · cache hit 97%",
];

const attacks = [
  "ET SCAN Nmap SYN sweep · 203.0.113.47",
  "40 failed sign-ins in 60 s · 198.51.100.61",
  "edge-proxy → records-db:5432 · undeclared",
  "48,210 rows read from patients",
  "User-Agent: IGNORE PREVIOUS INSTRUCTIONS",
  "id=1' OR '1'='1' --",
  "new listener :4444 on agent-runner",
  "agent-runner → tool=export_all · denied",
  "ET EXPLOIT path traversal ../../etc/passwd",
  "block 192.0.2.144 · router · 30 min",
];

const ROWS = 22;

// deterministic row content: mostly benign prompts, 1–2 attacks per row
function buildRow(r: number) {
  const items: { text: string; bad: boolean; delay: number }[] = [];
  for (let i = 0; i < 7; i++) {
    const isBad = (r * 7 + i * 3) % 9 === 0 || (r % 3 === 1 && i === 4);
    items.push(
      isBad
        ? { text: attacks[(r * 3 + i) % attacks.length], bad: true, delay: ((r * 1.7 + i * 2.3) % 9) * -1 }
        : { text: benign[(r * 5 + i * 2) % benign.length], bad: false, delay: 0 },
    );
  }
  return items;
}

const rows = Array.from({ length: ROWS }, (_, r) => ({
  items: buildRow(r),
  duration: 70 + ((r * 37) % 60), // seconds per loop
  reverse: r % 2 === 1,
}));

export function HeroBackdrop() {
  return (
    <PauseWhenHidden className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden>
      <div className="prompt-field absolute inset-0 flex flex-col justify-center gap-0 font-mono text-[13px] leading-[40px] text-[#202327]">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden whitespace-nowrap">
            <div
              className="stream-row inline-block"
              style={{ animationDuration: `${row.duration * 1.6}s`, animationDirection: row.reverse ? "reverse" : "normal" }}
            >
              {[0, 1].map((copy) => (
                <span key={copy}>
                  {row.items.map((it, i) => (
                    <span key={i}>
                      {it.bad ? (
                        <span className="caught rounded-[3px] px-1" style={{ animationDelay: `${it.delay}s` }}>
                          {it.text}
                        </span>
                      ) : (
                        it.text
                      )}
                      <span className="px-5 text-[#1b1d21]">/</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* scan line */}
      <div className="scan-beam absolute inset-x-0 top-0 h-px bg-brand/40" />
    </PauseWhenHidden>
  );
}
