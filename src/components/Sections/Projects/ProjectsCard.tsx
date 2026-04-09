

type ProjectCardProps = {
  image: string;
  title?: string;
  description?: string;
};

export default function ProjectCard({
  image,
  title,
  description,
}: ProjectCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl shadow-md bg-white relative">

      {/* Image */}
      <img
        src={image}
        alt={title || "Project image"}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Optional overlay */}
      {(title || description) && (
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-6 text-white">
          {title && (
            <h3 className="text-xl font-bold">{title}</h3>
          )}
          {description && (
            <p className="text-sm text-white/80 mt-1">
              {description}
            </p>
          )}
        </div>
      )}

    </div>
  );
}