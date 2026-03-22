export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-white py-9">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-xs font-medium text-gray-400">
          © {currentYear} Biliv Services. Tous droits reserves.
        </p>
        <p className="text-xs text-gray-500">
          Lome, Togo · <span className="font-semibold text-[#006837]">Invisible Tech Logistics</span>
        </p>
      </div>
    </footer>
  );
}
