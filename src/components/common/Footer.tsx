import { Link } from "react-router-dom"
import { Logo } from "@/components/common/Logo"

const COMPANY_LINKS = [
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "#", label: "Newsroom" },
  { to: "#", label: "Press" },
  { to: "#", label: "Careers" },
  { to: "#", label: "Investors" },
]

const PRODUCT_LINKS = [
  { to: "/dashboard/transfer", label: "Send money" },
  { to: "#", label: "Remitly One" },
  { to: "#", label: "Remitly Business" },
]

const RESOURCE_LINKS = [
  { to: "#", label: "Rates and Fees" },
  { to: "#", label: "Swift codes" },
  { to: "#", label: "Fraud and Scam Resources" },
  { to: "#", label: "Partners" },
  { to: "#", label: "Routing numbers" },
  { to: "#", label: "IBAN numbers" },
  { to: "#", label: "Currency Converter" },
  { to: "#", label: "Reviews" },
  { to: "#", label: "Become a Remitly Partner" },
  { to: "#", label: "Refer friends" },
  { to: "#", label: "Seafarers" },
  { to: "#", label: "Insights" },
]

const SUPPORT_LINKS = [
  { to: "/help", label: "Help" },
  { to: "#", label: "File a complaint" },
]

const LEGAL_LINKS = [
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
    <div className="flex flex-col gap-3">
      <div className="text-base font-semibold text-white">{title}</div>
      <ul className="flex flex-col gap-2">
        {links.map(({ to, label }) => (
          <li key={label}>
            <Link
              to={to}
              className="text-sm text-[#7d9db5] underline decoration-[#7d9db5] underline-offset-2 hover:text-white hover:decoration-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FooterLink({
  to,
  label,
}: {
  to: string
  label: string
}) {
  return (
    <Link
      to={to}
      className="text-sm text-[#7d9db5] underline decoration-[#7d9db5] underline-offset-2 hover:text-white hover:decoration-white"
    >
      {label}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#22354C] text-white">
      <div className="mx-auto max-w-[1140px] px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <FooterColumn title="Company" links={COMPANY_LINKS} />
          <FooterColumn title="Products" links={PRODUCT_LINKS} />
          <FooterColumn title="Resources" links={RESOURCE_LINKS} />
          <div className="flex flex-col gap-8 sm:col-span-2 lg:col-span-2">
            <FooterColumn title="Support" links={SUPPORT_LINKS} />
            <div className="flex flex-col gap-3">
              <div className="text-base font-semibold text-white">Connect</div>
              <ul className="flex gap-3">
                <li>
                  <a
                    href="https://www.facebook.com/Remitly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded text-white/80 hover:text-white"
                    aria-label="Facebook"
                  >
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M36 18C36 8.059 27.941 0 18 0S0 8.059 0 18c0 8.99 6.582 16.44 15.2 17.97V23.26h-4.4V18h4.4v-3.4c0-4.33 2.58-6.73 6.68-6.73 1.93 0 3.93.35 3.93.35v4.32h-2.22c-2.18 0-2.86 1.36-2.86 2.75V18h4.87l-.78 5.26h-4.09v12.71C29.42 34.44 36 26.99 36 18z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/remitly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center text-white/80 hover:text-white"
                    aria-label="X"
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Link
          to="/"
          className="mt-10 flex items-center font-bold text-white"
          aria-label="Remitly Money"
        >
          <Logo variant="light" type="full" size={36} />
        </Link>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {LEGAL_LINKS.map(({ to, label }) => (
            <FooterLink key={label} to={to} label={label} />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
          <div className="flex flex-wrap gap-4">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 items-center gap-2 rounded-lg bg-black px-4 py-2"
              title="Google Play"
            >
              <span className="flex flex-col items-start text-left text-white">
                <span className="text-[10px] leading-tight">GET IT ON</span>
                <span className="text-sm font-medium">Google Play</span>
              </span>
            </a>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 items-center gap-2 rounded-lg bg-black px-4 py-2"
              title="App Store"
            >
              <span className="flex flex-col items-start text-left text-white">
                <span className="text-[10px] leading-tight">Download on the</span>
                <span className="text-sm font-medium">App Store</span>
              </span>
            </a>
          </div>
          <div className="flex flex-col items-start gap-2">
            <p className="text-sm text-white/80">
              Scan the code with your phone to get the app
            </p>
            <div className="flex size-20 items-center justify-center rounded border border-white/30 bg-white/10">
              <svg width="64" height="64" viewBox="0 0 64 64" className="size-16 text-white/90">
                <rect width="64" height="64" fill="white" fillOpacity="0.1" rx="4" />
                <text x="32" y="36" textAnchor="middle" fontSize="10" fill="currentColor">QR</text>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-8">
          <p className="text-sm text-white/80">
            ©2012 – {new Date().getFullYear()} Remitly, Inc. All rights reserved
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">
            Remitly, Inc. is Licensed as a Money Transmitter by the New York
            State Department of Financial Services and in PR (TM-143), a Foreign
            Transmittal Agency in MA, and a Currency Transmitter in RI. NMLS No.
            1028236. Registered address: 401 Union Street, Suite 1000, Seattle,
            WA, 98101, USA.
          </p>
        </div>
      </div>
    </footer>
  )
}
