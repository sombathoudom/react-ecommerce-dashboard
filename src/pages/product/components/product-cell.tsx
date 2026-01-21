type ProductCellProps = {
  image?: string;
  title: string;
  subtitle: number;
};

export function ProductCell({ image, title, subtitle }: ProductCellProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Image */}
      <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-200 overflow-hidden">
        {image && (
          <img
            src={image}
            alt="product-image"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Text */}
      <div className="flex flex-col">
        <span className="font-medium text-muted-foreground">
          {title}
        </span>
        <span className="text-sm font-medium text-muted-foreground">
          {subtitle}
        </span>
      </div>
    </div>
  );
}
