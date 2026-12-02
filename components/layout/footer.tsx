import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { navigation, organization } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1a2f3d] text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_.7fr_.8fr]">
          <div className="max-w-md">
            <BrandMark inverted />
            <p className="mt-7 text-base leading-8 text-white/68">{organization.description}</p>
            <div className="mt-8 flex flex-col gap-3 text-sm text-white/75">
              <span className="flex items-center gap-3"><MapPin className="size-4 text-accent" />{organization.location}</span>
              <a href={`mailto:${organization.email}`} className="flex items-center gap-3 hover:text-white"><Mail className="size-4 text-accent" />{organization.email}</a>
            </div>
          </div>
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-accent">Explore</p>
            <ul className="space-y-3">
              {navigation.map((item) => <li key={item.href}><a href={item.href} className="inline-flex items-center gap-1.5 text-sm text-white/68 transition-colors hover:text-white">{item.label}<ArrowUpRight className="size-3" /></a></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent">Stay connected</p>
            <h2 className="font-heading text-3xl leading-tight">News about dialogue and peacebuilding.</h2>
            <div className="mt-6"><NewsletterForm /></div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-5 border-t border-white/12 pt-7 text-xs text-white/58 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Peace Initiative Bhutan. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/privacy" className="hover:text-white">Privacy draft</a>
            <a href="/accessibility" className="hover:text-white">Accessibility</a>
            <a href="/donation-information" className="hover:text-white">Donation information</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

