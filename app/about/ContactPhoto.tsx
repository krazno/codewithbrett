import "./contact-photos.css";

export default function ContactPhoto() {
  return (
    <div className="contact-photo-backdrop" aria-hidden="true">
      <img
        src="/media/portfolio-v2/contact/brett-ray-kurzweil-footer.webp"
        srcSet="/media/portfolio-v2/contact/brett-ray-kurzweil-footer-640.webp 640w, /media/portfolio-v2/contact/brett-ray-kurzweil-footer.webp 792w"
        sizes="(max-width: 680px) 100vw, (max-width: 1400px) 57vw, 800px"
        alt=""
        width={792}
        height={495}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
