// in frontend/src/components/Navbar.tsx
export default function Navbar() {
  return (
    <header className="bg-white shadow-sm h-20 flex items-center justify-between px-8">
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      {/* You can add user profile info here later */}
      <div className="text-gray-500">Welcome, Admin!</div>
    </header>
  );
}