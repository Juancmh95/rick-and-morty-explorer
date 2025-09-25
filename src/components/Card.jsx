
export default function Card({ image, title, subtitle, footer }) {
  return (
    <div className="bg-white/80 dark:bg-white/5 rounded-lg shadow hover:shadow-md transition overflow-hidden">
      {image && <img src={image} alt={title} className="w-full aspect-square object-cover" />}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        {subtitle && <p className="text-sm opacity-80 mt-1">{subtitle}</p>}
        {footer && <p className="text-xs opacity-70 mt-3">{footer}</p>}
      </div>
    </div>
  );
}

