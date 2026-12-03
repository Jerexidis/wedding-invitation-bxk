import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    CalendarDays,
    ChevronDown,
    Church,
    Clock3,
    Heart,
    Music2,
    Navigation,
    Pause,
    Sparkles,
    UtensilsCrossed,
} from 'lucide-react'
import './invitation.css'

const SLUG = 'vero-y-juan'
const BASE = `/invitations/${SLUG}`
const EVENT_DATE = '2026-12-26T15:00:00-06:00'
const AUDIO = `${BASE}/audio/eres-toda-una-mujer-bxs.mp3`

const photos = Array.from({ length: 6 }, (_, index) => `${BASE}/img/photo-${index + 1}.webp`)
const OPENING_PHOTO = `${BASE}/img/opening-cover.webp`

const events = [
    {
        type: 'Ceremonia',
        name: 'Parroquia del Divino Salvador',
        address: 'Niños Héroes #120, Col. Trojes de Alonso',
        time: '3:00 pm',
        maps: 'https://www.google.com/maps/search/?api=1&query=Parroquia%20del%20Divino%20Salvador%2C%20Ni%C3%B1os%20H%C3%A9roes%20120%2C%20Trojes%20de%20Alonso%2C%20Aguascalientes',
        icon: Church,
        photo: `${BASE}/img/venue-church.webp`,
        photoAlt: 'Fachada de la Parroquia del Divino Salvador',
    },
    {
        type: 'Recepción',
        name: 'Recepción en casa',
        address: 'Calle Venustiano Carranza #210',
        schedule: [
            { label: 'Comida', time: '4:00 pm a 7:00 pm' },
            { label: 'Baile', time: '7:00 pm a 1:00 am' },
        ],
        maps: 'https://maps.app.goo.gl/cNu8PuXcRBHyEKe48',
        icon: UtensilsCrossed,
        photo: `${BASE}/img/venue-reception.webp`,
        photoAlt: 'Casa donde se realizará la recepción',
    },
]

const calculateTime = () => {
    const distance = new Date(EVENT_DATE).getTime() - Date.now()
    if (distance <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
        days: Math.floor(distance / 86400000),
        hours: Math.floor((distance / 3600000) % 24),
        minutes: Math.floor((distance / 60000) % 60),
        seconds: Math.floor((distance / 1000) % 60),
    }
}

function useCountdown() {
    const [time, setTime] = useState(calculateTime)
    useEffect(() => {
        const timer = window.setInterval(() => setTime(calculateTime()), 1000)
        return () => window.clearInterval(timer)
    }, [])
    return time
}

function SectionTitle({ eyebrow, children, light = false, id }) {
    return (
        <header className={`ays-heading${light ? ' ays-heading--light' : ''}`} data-reveal>
            <span>{eyebrow}</span>
            <h2 id={id}>{children}</h2>
            <i aria-hidden="true" />
        </header>
    )
}

function MusicControl({ active }) {
    const audioRef = useRef(null)
    const [playing, setPlaying] = useState(false)

    useEffect(() => {
        if (!active || !audioRef.current) return
        audioRef.current.play().catch(() => setPlaying(false))
    }, [active])

    const toggle = async () => {
        const audio = audioRef.current
        if (!audio) return
        if (audio.paused) {
            await audio.play().catch(() => setPlaying(false))
        } else {
            audio.pause()
        }
    }

    return (
        <>
            <audio ref={audioRef} src={AUDIO} preload="metadata" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
            {active && (
                <button className={`ays-music${playing ? ' is-playing' : ''}`} type="button" onClick={toggle} aria-label={playing ? 'Pausar música' : 'Reproducir música'}>
                    {playing ? <Pause size={16} /> : <Music2 size={16} />}
                    <span>{playing ? 'Pausar' : 'Música'}</span>
                </button>
            )}
        </>
    )
}

function Opening({ onOpen }) {
    return (
        <div className="ays-opening">
            <img src={OPENING_PHOTO} alt="Vero y Juan celebrando 25 años" />
            <div className="ays-opening__veil" />
            <div className="ays-opening__content">
                <p>Celebramos 25 años</p>
                <h1><span>Vero</span><b>&</b><span>Juan</span></h1>
                <time>26 · 12 · 2026</time>
                <button type="button" onClick={onOpen}>
                    <Heart size={17} fill="currentColor" />
                    Abrir invitación
                </button>
            </div>
        </div>
    )
}

function Hero() {
    return (
        <header className="ays-hero">
            <img src={photos[1]} alt="Vero y Juan celebrando juntos" className="ays-hero__photo" />
            <div className="ays-hero__overlay" />
            <div className="ays-hero__copy" data-reveal>
                <p>Bodas de Plata</p>
                <h1>Vero <i>&</i> Juan</h1>
                <time>26 · 12 · 2026</time>
            </div>
            <button type="button" className="ays-scroll" onClick={() => document.querySelector('#historia')?.scrollIntoView({ behavior: 'smooth' })}>
                <span>Descubre nuestra historia</span>
                <ChevronDown size={18} />
            </button>
        </header>
    )
}

function SilverRings({ placement }) {
    const metalId = `ays-ring-metal-${placement}`
    const gemId = `ays-ring-gem-${placement}`

    return (
        <svg className={`ays-rings ays-rings--${placement}`} viewBox="0 0 220 150" aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id={metalId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#66717d" />
                    <stop offset=".2" stopColor="#f8fbfd" />
                    <stop offset=".43" stopColor="#a5b0bb" />
                    <stop offset=".67" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#707b87" />
                </linearGradient>
                <radialGradient id={gemId} cx="35%" cy="25%" r="80%">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset=".35" stopColor="#dbe8f1" />
                    <stop offset=".72" stopColor="#9eafbf" />
                    <stop offset="1" stopColor="#f8fbff" />
                </radialGradient>
            </defs>

            <g className="ays-rings__ring ays-rings__ring--diamond" transform="rotate(-14 78 84)">
                <ellipse cx="78" cy="84" rx="49" ry="43" fill="none" stroke={`url(#${metalId})`} strokeWidth="9" />
                <ellipse cx="78" cy="84" rx="44" ry="38" fill="none" stroke="#687582" strokeOpacity=".48" strokeWidth="1.2" />
                <ellipse cx="78" cy="84" rx="49" ry="43" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.2" />
                <ellipse cx="78" cy="84" rx="47" ry="41" fill="none" stroke="#ffffff" strokeOpacity=".62" strokeDasharray="1.5 7" strokeWidth="2.3" />
                <path d="M57 46 65 35h26l8 11-21 15Z" fill={`url(#${gemId})`} stroke="#667583" strokeWidth="1.7" />
                <path d="m57 46 21-11 21 11M65 35l13 26 13-26M78 35v26M57 46h42" fill="none" stroke="#ffffff" strokeOpacity=".86" strokeWidth="1" />
                <path d="M64 50v11M92 50v11M70 38l-8-7M86 38l8-7" stroke={`url(#${metalId})`} strokeWidth="3" strokeLinecap="round" />
            </g>

            <g className="ays-rings__ring ays-rings__ring--band" transform="rotate(13 142 87)">
                <ellipse cx="142" cy="87" rx="50" ry="44" fill="none" stroke={`url(#${metalId})`} strokeWidth="10" />
                <ellipse cx="142" cy="87" rx="45" ry="39" fill="none" stroke="#667481" strokeOpacity=".5" strokeWidth="1.2" />
                <ellipse cx="142" cy="87" rx="50" ry="44" fill="none" stroke="#ffffff" strokeOpacity=".66" strokeWidth="1.2" />
                <path d="M105 58c12-14 29-19 46-14" fill="none" stroke="#ffffff" strokeOpacity=".82" strokeWidth="2" strokeLinecap="round" />
                {[108, 119, 130, 141, 152, 163, 174].map((cx, index) => (
                    <circle key={cx} cx={cx} cy={49 - Math.abs(index - 3) * 2} r="2.5" fill={`url(#${gemId})`} stroke="#7e8d9b" strokeWidth=".8" />
                ))}
                <path d="M112 121c17 11 43 13 62-2" fill="none" stroke="#ffffff" strokeOpacity=".58" strokeDasharray="2 6" strokeWidth="1.8" />
            </g>

            <path className="ays-rings__sparkle ays-rings__sparkle--one" d="M181 22v18M172 31h18M175 25l12 12M187 25l-12 12" />
            <path className="ays-rings__sparkle ays-rings__sparkle--two" d="M32 104v13M25.5 110.5h13" />
            <path className="ays-rings__sparkle ays-rings__sparkle--three" d="M205 101v10M200 106h10" />
            <circle cx="198" cy="57" r="2.5" fill="#ffffff" />
            <circle cx="43" cy="31" r="1.8" fill="#ffffff" />
        </svg>
    )
}

function Quote() {
    return (
        <section className="ays-quote" id="historia">
            <SilverRings placement="quote" />
            <Heart size={24} strokeWidth={1.1} data-reveal />
            <h2 data-reveal>Vero <i>&</i> Juan</h2>
            <blockquote data-reveal>
                “Han sido 25 años de risas, aprendizajes y de construir un hogar maravilloso juntos. Volvería a decir que sí un millón de veces más.”
            </blockquote>
            <p data-reveal>Queremos renovar nuestros votos…<br /><strong>¡Y compartir este día especial contigo!</strong></p>
        </section>
    )
}

function SaveTheDate() {
    return (
        <section className="ays-save-date">
            <div className="ays-save-date__photo" data-reveal>
                <img src={photos[0]} alt="Vero y Juan el día de su boda" loading="lazy" />
            </div>
            <div className="ays-save-date__card" data-reveal>
                <p>Una fecha para celebrar</p>
                <strong>26 · 12 · 26</strong>
                <span>Sábado</span>
                <CalendarDays size={28} strokeWidth={1.2} />
                <a
                    href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Bodas%20de%20Plata%20de%20Vero%20y%20Juan&dates=20261226T210000Z%2F20261227T070000Z&details=Acomp%C3%A1%C3%B1anos%20a%20celebrar%2025%20a%C3%B1os%20de%20amor.&location=Parroquia%20del%20Divino%20Salvador%2C%20Ni%C3%B1os%20H%C3%A9roes%20120%2C%20Trojes%20de%20Alonso%2C%20Aguascalientes"
                    target="_blank"
                    rel="noreferrer"
                >
                    Agregar al calendario
                </a>
            </div>
        </section>
    )
}

function Welcome() {
    return (
        <section className="ays-welcome">
            <SilverRings placement="welcome" />
            <Sparkles size={28} strokeWidth={1.1} data-reveal />
            <p data-reveal>Bienvenidos a este día tan especial.</p>
            <blockquote data-reveal>
                Veinticinco años después, seguimos comprobando que el amor verdadero se construye paso a paso, y hoy nos alegra compartirlo con ustedes.
            </blockquote>
        </section>
    )
}

function Countdown() {
    const time = useCountdown()
    return (
        <section className="ays-countdown">
            <p data-reveal>Prepárate para el gran día</p>
            <h2 data-reveal>Solo faltan</h2>
            <div className="ays-countdown__grid" data-reveal>
                {[
                    ['Días', time.days],
                    ['Horas', time.hours],
                    ['Minutos', time.minutes],
                    ['Segundos', time.seconds],
                ].map(([label, value]) => (
                    <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
                ))}
            </div>
            <blockquote data-reveal>“25 años caminando juntos, con amor y con Dios como guía.”</blockquote>
        </section>
    )
}

function Padrinos() {
    return (
        <section className="ays-family">
            <SectionTitle eyebrow="Con la bendición de Dios y de">Nuestros padrinos</SectionTitle>
            <div className="ays-padrinos" data-reveal>
                <span>Padrinos de velación</span>
                <h3>Miguel Muñoz <b>&</b> Cuca de Santiago</h3>
            </div>
        </section>
    )
}

function Family() {
    return (
        <section className="ays-family" aria-labelledby="ays-family-title">
            <SectionTitle eyebrow="Con cariño" id="ays-family-title">Nuestras familias</SectionTitle>
            <div className="ays-family__parents">
                <article className="ays-family__card ays-family__card--bride" data-reveal>
                    <span>Papás de la novia</span>
                    <div className="ays-family__name-with-dove">
                        <h3>Ma. Socorro Zapata</h3>
                        <img className="ays-family__dove" src={`${BASE}/img/dove.png`} alt="" aria-hidden="true" />
                    </div>
                    <h3>Rigoberto López</h3>
                </article>
                <article className="ays-family__card" data-reveal>
                    <span>Papás del novio</span>
                    <h3>Ma. Socorro Chávez</h3>
                    <h3>Ismael Lara</h3>
                </article>
            </div>
            <div className="ays-family__children" data-reveal>
                <span>Nuestros hijos</span>
                <p>Juan Pablo <i aria-hidden="true">&</i> Danny</p>
            </div>
        </section>
    )
}

function AlbumInvitationLink() {
    return (
        <section className="ays-album-invite">
            <div>
                <p>Los recuerdos siguen creciendo</p>
                <h2>Álbum digital</h2>
            </div>
            <Link to="/i/vero-y-juan/album">Comparte tus fotos <span aria-hidden="true">↗</span></Link>
        </section>
    )
}

function Events() {
    return (
        <section className="ays-events">
            <SectionTitle eyebrow="Acompáñanos">Dónde & cuándo</SectionTitle>
            <div className="ays-events__grid">
                {events.map((event) => {
                    const Icon = event.icon
                    return (
                        <article className="ays-event" key={event.type} data-reveal>
                            <div className={`ays-event__photo${event.pending ? ' ays-event__photo--pending' : ''}`}>
                                {event.photo ? (
                                    <img src={event.photo} alt={event.photoAlt} loading="lazy" />
                                ) : (
                                    <div className="ays-event__placeholder">
                                        <Sparkles size={34} strokeWidth={1.1} />
                                        <span>Ubicación pendiente</span>
                                    </div>
                                )}
                            </div>
                            <div className="ays-event__body">
                                <Icon size={30} strokeWidth={1.15} />
                                <p>{event.type}</p>
                                <h3>{event.name}</h3>
                                {event.schedule ? (
                                    <div className="ays-event__schedule">
                                        {event.schedule.map((item) => (
                                            <div key={item.label}>
                                                <span>{item.label}</span>
                                                <time><Clock3 size={15} /> {item.time}</time>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <time><Clock3 size={15} /> {event.time}</time>
                                )}
                                <address>{event.address}</address>
                                {event.maps ? (
                                    <a href={event.maps} target="_blank" rel="noreferrer"><Navigation size={16} /> Ir a ubicación</a>
                                ) : (
                                    <span className="ays-event__pending">Próximamente</span>
                                )}
                            </div>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}

function DressCode() {
    return (
        <section className="ays-dress" aria-labelledby="ays-dress-title">
            <SectionTitle eyebrow="Un detalle especial" light>Dress code</SectionTitle>
            <p className="ays-dress__note" id="ays-dress-title">
                Les pedimos llevar al menos una prenda en azul cielo.
            </p>
            <div className="ays-dress__swatch" aria-label="Azul cielo de referencia">
                <span aria-hidden="true" />
                <strong>Azul cielo</strong>
            </div>
            <p className="ays-dress__thanks">
                Agradecemos mucho que nos acompañen luciendo este color tan especial para nosotros.
            </p>
        </section>
    )
}

function SoundNotice({ onClose }) {
    return (
        <div className="ays-sound-notice" role="presentation">
            <section className="ays-sound-notice__card" role="dialog" aria-modal="true" aria-labelledby="ays-sound-notice-title" aria-describedby="ays-sound-notice-copy">
                <Music2 size={27} strokeWidth={1.3} aria-hidden="true" />
                <p>Un detalle para disfrutar</p>
                <h2 id="ays-sound-notice-title">Sube el volumen</h2>
                <span id="ays-sound-notice-copy">Te invitamos a subir el volumen de tu dispositivo para disfrutar la música de nuestra invitación.</span>
                <button type="button" onClick={onClose}>Continuar</button>
            </section>
        </div>
    )
}

function Gallery({ hidden }) {
    if (hidden) return null
    const layout = [photos[0], photos[1], photos[2], photos[3], photos[4], photos[5]]
    return (
        <section className="ays-gallery">
            <SectionTitle eyebrow="Nuestra historia">Momentos para siempre</SectionTitle>
            <div className="ays-gallery__grid">
                {layout.map((photo, index) => <img key={photo} src={photo} alt={`Recuerdo de Vero y Juan ${index + 1}`} loading="lazy" data-reveal />)}
            </div>
        </section>
    )
}

export default function VeroYJuan({ hideGallery = false }) {
    const [open, setOpen] = useState(false)
    const [showSoundNotice, setShowSoundNotice] = useState(false)

    useEffect(() => {
        const previous = document.title
        document.title = 'Bodas de Plata | Vero y Juan'
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Montserrat:wght@300;400;500;600&display=swap'
        document.head.appendChild(link)
        return () => { document.title = previous; link.remove() }
    }, [])

    useEffect(() => {
        if (!open) return
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible')
                    observer.unobserve(entry.target)
                }
            })
        }, { threshold: 0.12 })
        document.querySelectorAll('[data-reveal]').forEach((node) => observer.observe(node))
        return () => observer.disconnect()
    }, [open])

    return (
        <div className="ays-invitation">
            <MusicControl active={open} />
            {!open ? <Opening onOpen={() => { setOpen(true); setShowSoundNotice(true) }} /> : (
                <main>
                    <Hero />
                    <Quote />
                    <SaveTheDate />
                    <Welcome />
                    <Countdown />
                    <Padrinos />
                    <Family />
                    <Events />
                    <DressCode />
                    <Gallery hidden={hideGallery} />
                    <AlbumInvitationLink />
                    <footer className="ays-footer">
                        <Heart size={22} fill="currentColor" />
                        <h2>Vero <i>&</i> Juan</h2>
                        <p>Gracias por acompañarnos a celebrar 25 años de amor.</p>
                        <time>26 · 12 · 2026</time>
                    </footer>
                </main>
            )}
            {open && showSoundNotice && <SoundNotice onClose={() => setShowSoundNotice(false)} />}
        </div>
    )
}
