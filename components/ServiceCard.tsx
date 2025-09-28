type Props = {
  title: string;
  desc: string;
  icon?: React.ReactNode;
};

export default function ServiceCard({ title, desc, icon }: Props) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="mb-3">{icon ?? '🛡️'}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}
