import Link from "next/link";

export default function Navbar({ title}) {
  return (
    <nav className="bg-slate-900 text-white p-4">

      <div className="flex justify-between items-center">

        <h1 className="text-xl font-bold">
          {title}
        </h1>

        <Link href="/">Home</Link>

      </div>

    </nav>
  );
}