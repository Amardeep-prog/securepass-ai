import { ShieldCheck, Code2, Globe, User } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5 bg-[#060b17]/80 backdrop-blur-sm px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">

        {/* Top Section */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Left */}
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-5 w-5 text-[#00e5ff]" />

            <div>
              <h3 className="text-lg font-semibold text-white">
                SecurePass AI
              </h3>

              <p className="mt-1 max-w-xl text-sm text-white/60">
                Enterprise-grade AI Password Security Intelligence platform.
                All password analysis runs locally in your browser. Nothing you
                type leaves your device except k-anonymized breach lookups.
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center gap-2 md:justify-end">
              <User className="h-4 w-4 text-[#00e5ff]" />
              <span className="text-sm text-white/70">
                Developed by
              </span>
            </div>

            <h3 className="mt-1 text-lg font-semibold text-[#00e5ff]">
              Amardeep Maroli
            </h3>

            <p className="text-sm text-white/50">
              Cybersecurity Intern • MCA Student
            </p>

            <a
              href="https://www.apisecurityguide.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm text-[#00e5ff] transition hover:text-cyan-300"
            >
              <Globe className="h-4 w-4" />
              www.apisecurityguide.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5"></div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

          <div className="text-xs text-white/45">
            © {new Date().getFullYear()} SecurePass AI. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/35">
            <span>React</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Tailwind CSS</span>
            <span>•</span>
            <span>zxcvbn-ts</span>
            <span>•</span>
            <span>Have I Been Pwned</span>
            <span>•</span>
            <span>NIST 800-63B</span>
            <span>•</span>
            <span>OWASP</span>

            <a
              href="https://www.apisecurityguide.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1 transition hover:text-[#00e5ff]"
            >
              <Code2 className="h-3.5 w-3.5" />
              API Security Guide
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}