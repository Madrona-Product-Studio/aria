import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/chat", label: "Chat" },
  { href: "/journey", label: "Journey" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-xs leading-relaxed text-gray-500">
          Aria provides general educational information about the menopause
          transition. It is not medical advice and is not a substitute for care
          from a qualified healthcare professional. Always consult your doctor
          about your health, and call emergency services if you have urgent
          symptoms.
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-gray-600 transition hover:text-gray-900"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="text-xs text-gray-500 sm:text-right">
            <p>
              A{" "}
              <a
                href="https://www.madronaproduct.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-700 underline decoration-gray-300 underline-offset-2 transition hover:text-indigo-600 hover:decoration-indigo-300"
              >
                Madrona Product Studio
              </a>{" "}
              project
            </p>
            <p className="mt-1">
              {`© ${new Date().getFullYear()} Aria Health · Madrona Product Studio`}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
