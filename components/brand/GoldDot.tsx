/* The gold dot (§5.2): the trailing full stop of a statement, in Gold —
   one per statement, a mark of certainty. Pass a string ending in "." and
   the final stop renders gold; or use <GoldDot /> standalone. */

export function GoldDot() {
  return <span className="gold-dot">.</span>;
}

export default function Statement({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const endsWithStop = children.trimEnd().endsWith('.');
  if (!endsWithStop) {
    return <span className={className}>{children}</span>;
  }
  const trimmed = children.trimEnd();
  const head = trimmed.slice(0, -1);
  return (
    <span className={className}>
      {head}
      <GoldDot />
    </span>
  );
}
