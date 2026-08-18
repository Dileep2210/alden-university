import Reveal from '../Reveal'
import type { CampusPhoto } from '../../data/mockData'
import './Gallery.css'

interface GalleryProps {
  photos: CampusPhoto[]
  className?: string
}

/** A hover-interactive grid of real campus photos — each tile zooms and
 * reveals its caption on hover, so the site's animated feel extends into
 * the photography too, not just the illustrations and UI. */
export default function Gallery({ photos, className }: GalleryProps) {
  return (
    <Reveal as="div" className={`gallery-grid${className ? ` ${className}` : ''}`} stagger={0.08} y={30}>
      {photos.map((p) => (
        <figure className="gallery-tile" key={p.url}>
          <img src={p.url} alt={p.caption} loading="lazy" />
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </Reveal>
  )
}
