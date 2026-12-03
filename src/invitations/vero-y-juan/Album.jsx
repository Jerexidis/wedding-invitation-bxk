import SharedAlbum from '../../album/SharedAlbum'
import { createDriveAlbumStore } from '../../utils/driveAlbumStore'
import './album.css'

const albumStore = createDriveAlbumStore('/api/albums/vero-y-juan')

function SilverRings() {
    return (
        <svg className="vyj-album-rings" viewBox="0 0 220 150" aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id="vyj-album-ring-metal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#66717d" />
                    <stop offset=".2" stopColor="#f8fbfd" />
                    <stop offset=".43" stopColor="#a5b0bb" />
                    <stop offset=".67" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#707b87" />
                </linearGradient>
                <radialGradient id="vyj-album-ring-gem" cx="35%" cy="25%" r="80%">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset=".35" stopColor="#dbe8f1" />
                    <stop offset=".72" stopColor="#9eafbf" />
                    <stop offset="1" stopColor="#f8fbff" />
                </radialGradient>
            </defs>
            <g transform="rotate(-14 78 84)">
                <ellipse cx="78" cy="84" rx="49" ry="43" fill="none" stroke="url(#vyj-album-ring-metal)" strokeWidth="9" />
                <ellipse cx="78" cy="84" rx="44" ry="38" fill="none" stroke="#687582" strokeOpacity=".48" strokeWidth="1.2" />
                <path d="M57 46 65 35h26l8 11-21 15Z" fill="url(#vyj-album-ring-gem)" stroke="#667583" strokeWidth="1.7" />
                <path d="m57 46 21-11 21 11M65 35l13 26 13-26M78 35v26M57 46h42" fill="none" stroke="#fff" strokeOpacity=".86" strokeWidth="1" />
            </g>
            <g transform="rotate(13 142 87)">
                <ellipse cx="142" cy="87" rx="50" ry="44" fill="none" stroke="url(#vyj-album-ring-metal)" strokeWidth="10" />
                <ellipse cx="142" cy="87" rx="45" ry="39" fill="none" stroke="#667481" strokeOpacity=".5" strokeWidth="1.2" />
                {[108, 119, 130, 141, 152, 163, 174].map((cx, index) => (
                    <circle key={cx} cx={cx} cy={49 - Math.abs(index - 3) * 2} r="2.5" fill="url(#vyj-album-ring-gem)" stroke="#7e8d9b" strokeWidth=".8" />
                ))}
            </g>
            <path d="M181 22v18M172 31h18M175 25l12 12M187 25l-12 12M32 104v13M25.5 110.5h13" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="2" />
        </svg>
    )
}

export default function VeroJuanAlbum() {
    return (
        <SharedAlbum
            className="vero-juan-album"
            eventFolder="vero-y-juan"
            kicker="Vero & Juan · Bodas de Plata"
            title="Nuestros recuerdos"
            intro="Comparte las fotos que tomes durante este día. Nos encantará guardar cada momento junto a ustedes."
            sectionLabel="Álbum compartido"
            galleryTitle="Recuerdos de nuestra celebración"
            emptyTitle="La primera foto puede ser tuya"
            emptyText="Sube tus fotos favoritas para empezar a llenar este álbum de recuerdos."
            footerText="Gracias por acompañarnos y compartir este día"
            heroImage="/invitations/vero-y-juan/img/photo-1.webp"
            heroImageAlt="Vero y Juan el día de su boda"
            invitationHref="/i/vero-y-juan"
            albumStore={albumStore}
            downloadsEnabled
            heroDecoration={<SilverRings />}
            configurationErrorText="Falta terminar la conexión privada con Google Drive."
        />
    )
}
