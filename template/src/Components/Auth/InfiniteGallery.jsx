const galleryImages = [
  { src: "../../../public/img1.jpg", ratio: "tall" },
  { src: "../../../public/img2.jpg", ratio: "short" },
  { src: "../../../public/img3.jpg", ratio: "medium" },
  { src: "../../../public/img3.jpg", ratio: "High" },
  { src: "../../../public/img3.jpg", ratio: "Short" },
];

const columns = [
  { images: galleryImages, direction: "up", speed: "30s" },
  { images: [...galleryImages].reverse(), direction: "down", speed: "35s" },
  { images: galleryImages, direction: "up", speed: "32s" },
];

function GalleryColumn({ images, direction, speed }) {
  return (
    <div className="gallery-column">
      <div
        className={`gallery-track ${direction}`}
        style={{ "--speed": speed }}
      >
        {[0, 1].map((copy) => (
          <div className="gallery-sequence" key={copy}>
            {images.map((image, index) => (
              <div
                className={`gallery-card ${image.ratio}`}
                key={`${copy}-${index}`}
              >
                <img src={image.src} alt="NixaFin finance" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InfiniteGallery() {
  return (
    <div className="nixafin-gallery">
      {columns.map((column, index) => (
        <GalleryColumn {...column} key={index} />
      ))}
    </div>
  );
}
