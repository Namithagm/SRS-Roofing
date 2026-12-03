const initialsOf = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();

export default function Avatar({ name, size = 32, dark = false }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${dark ? 'bg-taupe text-espresso' : 'bg-taupe-soft text-espresso border border-taupe-light'}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initialsOf(name)}
    </span>
  );
}
