import { isPosPhone, posScreenshotUrl } from './posScreenshots';
import './posProductVisual.css';

function screenshotSources(name, width) {
  const smallWidth = width / 2;
  const small = posScreenshotUrl(name, smallWidth);
  const large = posScreenshotUrl(name);
  return { src: small, srcSet: `${small} ${smallWidth}w, ${large} ${width}w` };
}

export function PosScreenshot({ name, mobileName, sizes, priority = false, alt = '' }) {
  const { width, height } = isPosPhone(name) ? { width: 780, height: 1688 } : { width: 1440, height: 900 };
  const image = (
    <img {...screenshotSources(name, width)} sizes={sizes} width={width} height={height}
      alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
  );
  if (!mobileName) return image;
  return (
    <picture>
      <source media="(max-width: 630px)" srcSet={screenshotSources(mobileName, 780).srcSet}
        sizes="90vw" width="780" height="1688" />
      {image}
    </picture>
  );
}

export function PosProductVisual({ priority = false, desktop = 'cashier', mobile = 'store', alt = '', phoneAlt = '' }) {
  return (
    <div className="pos-visual">
      <div className="pos-visual-desktop">
        <PosScreenshot name={desktop} priority={priority} alt={alt}
          sizes="(max-width: 700px) 75vw, (max-width: 1150px) 44vw, 510px" />
      </div>
      <div className="pos-visual-phone">
        <PosScreenshot name={mobile} priority={priority} alt={phoneAlt}
          sizes="(max-width: 700px) 22vw, 145px" />
      </div>
    </div>
  );
}
