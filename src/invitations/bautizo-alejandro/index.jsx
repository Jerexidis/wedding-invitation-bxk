import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Cross, MapPin, Music2 } from 'lucide-react'
import './invitation.css'

const base = '/invitations/bautizo-alejandro/img'
const slides = [
    { id: 'bautizo', label: 'Bautizo' },
    { id: 'familia', label: 'Familia y ceremonia' },
    { id: 'transicion', label: 'La aventura comienza' },
    { id: 'cumpleanos', label: 'Cumpleaños' },
    { id: 'recepcion', label: 'Recepción e itinerario' },
    { id: 'confirmar', label: 'Confirmación' },
]
const ceremonyMap = 'https://www.google.com/maps/search/?api=1&query=Capilla+de+la+Virgen+de+la+Dulce+Espera+Av+Ni%C3%B1os+H%C3%A9roes+126+Trojes+de+Alonso'
const partyMap = 'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n+Castillo+1ra+Privada+Benigno+Ch%C3%A1vez+617+Jes%C3%BAs+Mar%C3%ADa+Aguascalientes'
export default function BautizoAlejandro() {
    const deckRef = useRef(null)
    const audioRef = useRef(null)
    const [activeSlide, setActiveSlide] = useState(0)
    const [musicPlaying, setMusicPlaying] = useState(false)
    const [guestName, setGuestName] = useState('')
    const [guestCount, setGuestCount] = useState('2')
    const [guestMessage, setGuestMessage] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [saveError, setSaveError] = useState('')
    const [envelopeVisible, setEnvelopeVisible] = useState(true)
    const [envelopeOpen, setEnvelopeOpen] = useState(false)

    useEffect(() => {
        const previousTitle = document.title
        document.title = 'Bautizo y primer cumpleaños de Alejandro'
        const deck = deckRef.current
        const slideObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = slides.findIndex((slide) => slide.id === entry.target.id)
                    if (index >= 0) setActiveSlide(index)
                    if (entry.target.id === 'transicion') entry.target.classList.add('is-playing')
                }
            })
        }, { root: deck, threshold: 0.56 })
        deck?.querySelectorAll('.invite-slide').forEach((slide) => slideObserver.observe(slide))
        return () => {
            document.title = previousTitle
            slideObserver.disconnect()
        }
    }, [])

    const openEnvelope = async () => {
        setEnvelopeOpen(true)
        try {
            await audioRef.current?.play()
            setMusicPlaying(true)
        } catch {
            setMusicPlaying(false)
        }
        window.setTimeout(() => setEnvelopeVisible(false), 900)
    }

    const jumpTo = (index) => deckRef.current?.querySelector(`#${slides[index].id}`)?.scrollIntoView({ behavior: 'smooth' })
    const moveSlide = (step) => jumpTo(Math.min(slides.length - 1, Math.max(0, activeSlide + step)))
    const toggleMusic = async () => {
        const audio = audioRef.current
        if (!audio) return
        if (audio.paused) {
            try { await audio.play(); setMusicPlaying(true) }
            catch { setMusicPlaying(false) }
        } else {
            audio.pause()
            setMusicPlaying(false)
        }
    }
    const confirmAttendance = async (event) => {
        event.preventDefault()
        if (submitting) return
        setSubmitting(true)
        setSaveError('')
        setSubmitted(false)
        const message = `¡Hola! Soy ${guestName.trim()}. Confirmo mi asistencia al bautizo y primer cumpleaños de Alejandro para ${guestCount} persona(s).${guestMessage.trim() ? `\n\nMensaje: ${guestMessage.trim()}` : ''}`
        const whatsappWindow = window.open(`https://wa.me/524493695495?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
        if (whatsappWindow) whatsappWindow.opener = null

        try {
            const { addConfirmation } = await import('../../utils/rsvpStore')
            await addConfirmation('bautizo-alejandro', {
                name: guestName.trim(),
                guests: guestCount,
                message: guestMessage.trim(),
            })
            setSubmitted(true)
        } catch (error) {
            console.error('Error saving Bautizo Alejandro RSVP:', error)
            setSaveError('Tu confirmación se abrió en WhatsApp, pero no pudo guardarse en el dashboard.')
        } finally {
            setSubmitting(false)
        }
    }
    return <main className="hero-invite slide-deck" ref={deckRef}>
        {envelopeVisible && (
            <div className={`envelope-intro${envelopeOpen ? ' is-open' : ''}`} role="dialog" aria-label="Invitación para una celebración doble">
                <div className="envelope-scene">
                    <img className="envelope-float envelope-float--angel" src={`${base}/baptism-angel-communion.png`} alt="" />
                    <img className="envelope-float envelope-float--pegasus" src={`${base}/baptism-baby-pegasus-floating.png`} alt="" />
                    <p className="envelope-kicker">Con mucho cariño, para ti</p>
                    <button className="envelope-trigger" type="button" onClick={openEnvelope} aria-label="Abrir invitación">
                        <span className="envelope-letter"><strong>Alejandro</strong><small>9 · ENERO · 2027</small></span>
                        <span className="envelope-body" />
                        <span className="envelope-flap" />
                        <span className="envelope-seal" aria-hidden="true">✦</span>
                    </button>
                    <p className="envelope-copy">Tienes una invitación doble</p>
                    <p className="envelope-action">Toca el sobre para abrir</p>
                </div>
            </div>
        )}
        <audio ref={audioRef} src="/invitations/bautizo-alejandro/audio/i-wont-say-im-in-love.mp3" loop preload="metadata" onPause={() => setMusicPlaying(false)} onPlay={() => setMusicPlaying(true)} />
        <button className={`music-toggle${musicPlaying ? ' is-playing' : ''}`} style={{ display: envelopeVisible ? 'none' : undefined }} type="button" onClick={toggleMusic} aria-label={musicPlaying ? 'Pausar música' : 'Reproducir música'} title={musicPlaying ? 'Pausar música' : 'Reproducir música'}><Music2 size={16} /></button>

        <section className="invite-slide baptism-slide" id="bautizo">
            <div className="baptism-bg" aria-hidden="true" />
            <img className="baptism-decor baptism-decor--dove" src={`${base}/baptism-dove-cutout.png`} alt="Paloma con una rama de olivo" />
            <img className="baptism-decor baptism-decor--cross" src={`${base}/baptism-cross-watercolor.webp`} alt="Cruz bautismal" />
            <div className="baptism-copy">
                <p className="formal-kicker"><span /> Una bendición para compartir <span /></p>
                <div className="cross-emblem" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 4v24M7 12h18" /></svg></div>
                <p className="baptism-label">Mi bautizo</p>
                <h1>Alejandro</h1>
                <div className="fine-rule"><span>✦</span></div>
                <p className="baptism-message">Con la bendición de Dios y rodeado del amor de mi familia,<br className="desktop-break" /> te invito a celebrar un día muy especial.</p>
                <div className="baptism-date"><span>SÁBADO</span><b>09</b><span>ENERO<br />2027</span></div>
                <button className="formal-link" onClick={() => jumpTo(1)}>Ver invitación <ArrowDown size={14} /></button>
            </div>
            <SlideNav index={0} total={slides.length} moveSlide={moveSlide} />
        </section>

        <section className="invite-slide ceremony-slide" id="familia">
            <div className="ceremony-content">
                <p className="formal-kicker"><span /> El comienzo de un camino <span /></p>
                <h2>Con el amor de<br /><em>mis papás y padrinos</em></h2>
                <div className="family-grid"><div><span>Mis papás</span><p>Alejandro Durán<br />Elizabeth Galaviz</p></div><i>✦</i><div><span>Mis padrinos</span><p>Ana Cristina<br />Manuel Lomelí</p></div></div>
                <div className="ceremony-details">
                    <img className="ceremony-photo" src={`${base}/iglesia-bautizo.png`} alt="Capilla de la Virgen de la Dulce Espera" />
                    <div className="ceremony-icon"><Cross size={18} /></div><p className="location-time">Ceremonia · 01:30 p. m.</p><h3>Capilla de la Virgen<br />de la Dulce Espera</h3><p className="location-address">Av. Niños Héroes #126<br />Trojes de Alonso</p><a className="location-button" href={ceremonyMap} target="_blank" rel="noreferrer"><MapPin size={15} /> Abrir en Google Maps</a>
                </div>
            </div>
            <SlideNav index={1} total={slides.length} moveSlide={moveSlide} />
        </section>

        <section className="invite-slide story-transition" id="transicion" aria-label="Transición del bautizo al cumpleaños">
            <div className="transition-curtain curtain-left" /><div className="transition-curtain curtain-right" />
            <div className="transition-stars" aria-hidden="true">✦　✧　✦　✧　✦</div>
            <div className="transition-copy"><span className="transition-overline">Termina la ceremonia...</span><span className="transition-line" /><h2>¡La aventura<br /><em>apenas comienza!</em></h2><p>Un mismo festejado, dos motivos para celebrar.</p><button onClick={() => jumpTo(3)}>Abrir capítulo II <ArrowRight size={15} /></button></div>
            <img className="transition-art" src={`${base}/alejandro-baby-pegasus.png`} alt="Alejandro montando a Pegaso" />
            <div className="transition-stamp">II</div>
            <SlideNav index={2} total={slides.length} moveSlide={moveSlide} />
        </section>

        <section className="invite-slide birthday-slide" id="cumpleanos">
            <div className="birthday-sky" aria-hidden="true" />
            <div className="birthday-topline"><span>CAPÍTULO II</span><i>✦</i><span>¡A CELEBRAR!</span></div>
            <div className="birthday-layout">
                <div className="birthday-copy"><p className="birthday-kicker">Un año de aventuras</p><h2>¡También<br /><em>cumplo un añito!</em></h2><p>Después de mi bautizo, celebremos mi primer cumpleaños con pastel, abrazos y diversión.</p><div className="birthday-name">Alejandro <span>★</span></div></div>
                <div className="birthday-art"><div className="art-halo" /><span className="birthday-star star-a">✦</span><span className="birthday-star star-b">✧</span><span className="birthday-star star-c">✦</span><img className="birthday-portrait" src={`${base}/alejandro-hercules.webp`} alt="Alejandro vestido como pequeño héroe en el Olimpo" /><img className="floating-hero-companion" src={`${base}/hercules-baby-cutout.webp`} alt="Bebé y Pegaso entre nubes" /><img className="floating-pegasus" src={`${base}/pegaso-cutout.webp`} alt="Pegaso, compañero de aventuras" /><img className="floating-clouds" src={`${base}/birthday-watercolor-clouds.webp`} alt="Nubes de acuarela azul" /></div>
            </div>
            <SlideNav index={3} total={slides.length} moveSlide={moveSlide} />
        </section>

        <section className="invite-slide reception-slide" id="recepcion">
            <div className="reception-backdrop" aria-hidden="true" />
            <div className="reception-content"><p className="birthday-kicker">La celebración continúa</p><h2>Los esperamos<br /><em>en la fiesta</em></h2>
                <div className="reception-card">
                    <img className="reception-photo" src={`${base}/salon-castillo.png`} alt="Salón Castillo" />
                    <div className="reception-spark">✦</div><p className="location-time">Recepción y cumpleaños</p><h3>Salón Castillo</h3><p className="location-address">617, 1ra. Privada Benigno Chávez<br />Jesús María</p><div className="party-start"><span>La fiesta comienza</span><strong>4:00 p. m.</strong></div><div className="meal-time"><span>Comida · servicio de 2 horas</span><strong>4:30–6:30 p. m.</strong></div><a className="location-button" href={partyMap} target="_blank" rel="noreferrer"><MapPin size={15} /> Abrir en Google Maps</a>
                </div>
                <div className="party-timeline"><div><b>01</b><span>Celebramos su bautizo</span></div><i /><div><b>02</b><span>Festejamos su primer año</span></div></div>
            </div>
            <img className="reception-pegasus" src={`${base}/pegaso-cutout.webp`} alt="" />
            <SlideNav index={4} total={slides.length} moveSlide={moveSlide} />
        </section>

        <section className="invite-slide rsvp-section" id="confirmar">
            <div className="rsvp-card"><p className="birthday-kicker">Nos encantará verte</p><h2>¿Nos acompañas?</h2><p className="rsvp-copy">Confirma tu asistencia al bautizo y al primer cumpleaños de Alejandro.</p>
                <form onSubmit={confirmAttendance}><label htmlFor="guest-name">Tu nombre</label><input id="guest-name" value={guestName} onChange={(event) => setGuestName(event.target.value)} placeholder="Nombre y apellido" required /><label htmlFor="guest-count">Personas que asistirán</label><select id="guest-count" value={guestCount} onChange={(event) => setGuestCount(event.target.value)}><option value="1">1 persona</option><option value="2">2 personas</option><option value="3">3 personas</option><option value="4">4 personas</option><option value="5">5 personas</option></select><label htmlFor="guest-message">Mensaje <span>(opcional)</span></label><textarea id="guest-message" value={guestMessage} onChange={(event) => setGuestMessage(event.target.value)} placeholder="Escribe un mensaje para Alejandro y su familia" rows="3" /><button className="confirm-button" type="submit" disabled={submitting}>{submitting ? 'Guardando confirmación...' : 'Confirmar por WhatsApp'} <span>↗</span></button>{submitted && <p className="rsvp-status rsvp-status--success">Confirmación guardada correctamente.</p>}{saveError && <p className="rsvp-status rsvp-status--error">{saveError}</p>}</form>
            </div>
            <a className="slide-endnote" href="https://invita-ya.com" target="_blank" rel="noopener noreferrer">
                Hecho con Invita-Ya
            </a>
            <SlideNav index={5} total={slides.length} moveSlide={moveSlide} />
        </section>
    </main>
}

function SlideNav({ index, total, moveSlide }) {
    return <div className="slide-arrows"><button type="button" onClick={() => moveSlide(-1)} aria-label="Diapositiva anterior" disabled={index === 0}><ArrowLeft size={16} /></button><span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span><button type="button" onClick={() => moveSlide(1)} aria-label="Siguiente diapositiva" disabled={index === total - 1}><ArrowRight size={16} /></button></div>
}
