import Navbar from "./Navbar";

export default function AppShell({children}) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Navbar title="ToDo Manager" />

      <main className="flex-1 p-6 text-black">

     {children}

      </main>

      <footer className="p-4 text-center text-gray-500">

        My Todo Application

      </footer>

    </div>
  );
}