"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  X,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Constant from "@/config/constant";

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const { phoneNumber, email } = Constant.contact_details;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pb-[env(safe-area-inset-bottom)] md:bottom-6 md:right-6">
      <div
        className={cn(
          "absolute bottom-full right-0 mb-3 w-72 max-w-[calc(100vw-2.5rem)] origin-bottom-right rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-200 ease-out",
          open
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-1 opacity-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <span className="text-sm font-semibold text-slate-900">
            Get in touch
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="space-y-1 p-3">
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Phone className="h-4 w-4" />
            </span>
            <span>{phoneNumber}</span>
          </a>
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Mail className="h-4 w-4" />
            </span>
            <span className="truncate">{email}</span>
          </a>
          <Link
            href="/contact"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5"
          >
            Contact form →
          </Link>
          <div className="border-t border-slate-100 px-3 pb-1 pt-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Follow us
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md transition-colors hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/20 md:h-14 md:w-14"
        aria-label={open ? "Close contact" : "Open contact"}
        aria-expanded={open}
      >
        {open ? (
          <X className="h-5 w-5 md:h-6 md:w-6" />
        ) : (
          <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
        )}
      </button>
    </div>
  );
}
