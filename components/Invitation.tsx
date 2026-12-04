import MusicToggle from '@/components/MusicToggle';
import OpeningGate from '@/components/OpeningGate';
import RevealInit from '@/components/RevealInit';
import { getNameClass, type Guest } from '@/lib/guests';

const RUNDOWN = [
  ['18.00–18.45', 'Arrival'],
  ['18.45–18.50', 'Opening'],
  ['18.50–19.05', 'Voice of Fellowship'],
  ['19.05–19.35', 'Gala Dinner'],
  ['19.35–20.20', 'A Conversation with Ary Ginanjar'],
  ['20.20–20.35', 'Performance'],
  ['20.35–20.40', 'Closing'],
] as const;

type InvitationProps = {
  guest?: Guest;
  variant?: 'personal' | 'generic';
};

export default function Invitation({ guest, variant = 'personal' }: InvitationProps) {
  const isGeneric = variant === 'generic' || !guest;
  const name = guest?.name ?? 'Bapak/Ibu/Saudara/i';
  const salutation = guest?.salutation ?? 'Bapak/Ibu';
  const nameClass = guest ? guest.nameClass ?? getNameClass(guest.name) : undefined;

  return (
    <>
      <div className="atmos" aria-hidden="true">
        <div className="bokeh bokeh--far" />
        <div className="bokeh bokeh--near" />
        <div className="shard shard--a" />
        <div className="shard shard--b" />
      </div>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <MusicToggle />
      <OpeningGate guest={guest} />

      <main id="invitation-content" tabIndex={-1}>
        <div className="rays" aria-hidden="true">
          <div className="rays__layer rays__layer--a" />
          <div className="rays__layer rays__layer--b" />
        </div>

        <article className="card">
          <header className="hero">
            <p className="eyebrow fade-in s2">Gala Dinner Fellowship 2026</p>
            <h1 className="title">
              <span className="title__main fade-in s3">
                What Remains
                <span className="flare" aria-hidden="true" />
                <span className="flare flare--small" aria-hidden="true" />
              </span>
              <span className="title__lead fade-in s4">The Meaning We Leave</span>
            </h1>
            <p className="subtitle fade-in s5">
              A night of gratitude · growth · lasting meaning
            </p>
          </header>

          <img
            className="divider fade-in s6"
            src="/assets/divider.webp"
            alt=""
            aria-hidden="true"
          />

          <section className="greeting fade-in s7">
            <span className="greeting__label">Yth.</span>
            <p className={nameClass ? `greeting__name ${nameClass}` : 'greeting__name'} id="nama-tamu">
              {name}
            </p>
            {isGeneric ? (
              <p className="copy">
                Dengan penuh rasa syukur, kami mengundang Bapak/Ibu untuk hadir dalam{' '}
                <b>Gala Dinner Fellowship 2026</b>. Sebuah malam untuk merayakan perjalanan,
                pertumbuhan, dan kebaikan yang terus hidup serta memberi makna. Kehadiran
                Bapak/Ibu akan menjadi kehormatan dan kebahagiaan bagi kami.
              </p>
            ) : (
              <>
                <p className="copy">
                  Dengan penuh rasa syukur, kami mengundang {salutation} untuk hadir dalam{' '}
                  <b>Gala Dinner Fellowship 2026</b>.
                </p>
                <p className="copy">
                  Sebuah malam intimate yang mempertemukan Prof. Ary Ginanjar, para orang tua
                  asuh, dan anak-anak asuh dalam kehangatan kebersamaan. Momen untuk merayakan
                  perjalanan, pertumbuhan, serta kebaikan yang telah ditanamkan dan terus hidup
                  dalam setiap langkah kehidupan.
                </p>
                <p className="copy">
                  Kehadiran {salutation} akan menjadi kehormatan dan kebahagiaan bagi kami.
                </p>
              </>
            )}
          </section>

          <section className="date-block fade-in s8" aria-label="Detail acara">
            <i />
            <i />
            <i />
            <i />
            <span className="label">Hari / Tanggal</span>
            <div className="pill">
              <small>Jumat</small>18 Desember 2026
            </div>
            <div className="meta">
              <div>
                <span className="label">Waktu</span>
                <span className="meta__value">18.00 WIB – selesai</span>
              </div>
              <span className="meta__rule" aria-hidden="true" />
              <div>
                <span className="label">Tempat</span>
                <span className="meta__value">
                  Ruang Giblartar
                  <br />
                  Menara 165
                </span>
              </div>
            </div>
          </section>

          <img
            className="divider reveal"
            src="/assets/divider.webp"
            alt=""
            aria-hidden="true"
          />

          <section className="rundown">
            <div className="section-head reveal">
              <p className="eyebrow">The Evening</p>
              <h2>Rangkaian Acara</h2>
              <span className="flare" aria-hidden="true" />
            </div>

            <ol className="timeline">
              {RUNDOWN.map(([time, title]) => (
                <li className="event reveal" key={time}>
                  <span className="event__node" />
                  <div className="event__time">{time}</div>
                  <div className="event__body">
                    <h3>{title}</h3>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <img
            className="divider reveal"
            src="/assets/divider.webp"
            alt=""
            aria-hidden="true"
          />

          <section className="rundown">
            <div className="section-head reveal">
              <p className="eyebrow">Busana</p>
              <h2>Busana / Dress Code</h2>
              <span className="flare" aria-hidden="true" />
            </div>
            <div className="event__body" style={{ textAlign: 'center' }}>
              <h3>Batik</h3>
              <p className="copy">(Nuansa Warna: Biru Dongker, Emas, atau Hitam)</p>
            </div>
          </section>

          <img
            className="divider reveal"
            src="/assets/divider.webp"
            alt=""
            aria-hidden="true"
          />

          <section className="rundown">
            <div className="section-head reveal">
              <p className="eyebrow">RSVP</p>
              <h2>Konfirmasi Kehadiran (RSVP)</h2>
              <span className="flare" aria-hidden="true" />
            </div>
            <div className="event__body" style={{ textAlign: 'center' }}>
              <p className="copy">Mohon konfirmasi kehadiran sebelum 5 Desember 2026</p>
              <p className="copy">
                <a
                  className="rsvp-button"
                  href="https://wa.me/6281511159013?text=Halo%20Aliyah%20saya%20ingin%20mengonfirmasi%20kehadiran%20di%20Gala%20Dinner%20Fellowship%202026."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Konfirmasi Kehadiran via WhatsApp
                </a>
              </p>
              <p className="rsvp-contact">Aliyah +62 815-1115-9013</p>
            </div>
          </section>

          <img
            className="divider reveal"
            src="/assets/divider.webp"
            alt=""
            aria-hidden="true"
          />

          <footer className="footer reveal">
            <p className="footer__regards">Dengan hormat,</p>
            <p className="footer__org">Panitia Gala Dinner Fellowship 2026</p>
            <p className="footer__motto">The Meaning We Leave</p>
          </footer>
        </article>
      </main>

      <RevealInit />
    </>
  );
}
