import { Link } from "react-router-dom"
import { Handshake } from "lucide-react"

const companyLinks = [
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "#", label: "Newsroom" },
  { to: "#", label: "Careers" },
  { to: "#", label: "Investors" },
]

const productLinks = [
  { to: "/", label: "Send money" },
  { to: "#", label: "Remit One" },
  { to: "#", label: "Business" },
  { to: "/login", label: "Log in" },
  { to: "/register", label: "Sign up" },
]

const resourceLinks = [
  { to: "#", label: "Rates and Fees" },
  { to: "#", label: "Swift codes" },
  { to: "#", label: "Fraud and Scam Resources" },
  { to: "#", label: "Partners" },
  { to: "#", label: "Currency Converter" },
  { to: "#", label: "Reviews" },
  { to: "#", label: "Refer friends" },
]

const supportLinks = [
  { to: "/help", label: "Help" },
  { to: "#", label: "File a complaint" },
]

const legalLinks = [
  { to: "#", label: "User Agreement" },
  { to: "#", label: "Privacy Notice" },
  { to: "#", label: "Privacy Help Center" },
  { to: "#", label: "Security" },
  { to: "#", label: "Licenses" },
  { to: "#", label: "Accessibility" },
]

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { to: string; label: string }[]
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <ul className="flex flex-col gap-2">
        {links.map(({ to, label }) => (
          <li key={label}>
            <Link
              to={to}
              className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#16273C] text-white">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Products" links={productLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
          <div className="flex flex-col gap-4 md:col-span-2 lg:col-span-1">
            <FooterColumn title="Support" links={supportLinks} />
            <div>
              <h3 className="text-lg font-bold text-white">Connect</h3>
              <div className="mt-4 flex gap-4">
                <a
                  href="#"
                  className="text-white/80 hover:text-white"
                  aria-label="Facebook"
                >
                  <span className="text-sm font-medium">Facebook</span>
                </a>
                <a
                  href="#"
                  className="text-white/80 hover:text-white"
                  aria-label="X"
                >
                  <span className="text-sm font-medium">X</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 border-t border-white/20 pt-10 md:flex-row md:items-start md:justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-white"
          >
            <div className="flex size-8 items-center justify-center rounded bg-white/20">
              <Handshake className="size-4 text-white" />
            </div>
            <span>Remit Money</span>
          </Link>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {legalLinks.map(({ to, label }) => (
              <Link
                key={label}
                to={to}
                className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-10">
          <div className="flex gap-4">
            <button
              type="button"
              className="flex h-12 items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
            >
              <span className="flex flex-col items-start text-left">
                <span className="text-[10px]">GET IT ON</span>
                <span>Google Play</span>
              </span>
            </button>
            <button
              type="button"
              className="flex h-12 items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
            >
              <span className="flex flex-col items-start text-left">
                <span className="text-[10px]">Download on the</span>
                <span>App Store</span>
              </span>
            </button>
          </div>
          <div className="text-center text-sm text-white/80">
            <p>Scan the code with your phone to get the app</p>
            <div className="mx-auto mt-2 flex size-20 items-center justify-center rounded border border-white/30 bg-white/10">
              <span className="text-xs">QR</span>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-sm text-white/70">
          <p>© 2012 – {new Date().getFullYear()} Remit Money. All rights reserved.</p>
          <p className="mt-2 max-w-2xl">
            Licensed as a Money Transmitter where required. Registered address
            example.
          </p>
        </div>
      </div>
    </footer>
  )
}
