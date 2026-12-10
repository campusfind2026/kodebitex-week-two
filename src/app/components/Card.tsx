type CardProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function Card({
  title,
  description,
  children,
}: CardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
      <h3 className="mb-2 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="text-slate-600">{description}</p>

      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}