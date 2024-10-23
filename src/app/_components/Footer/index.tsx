import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 px-4 pt-12 text-neutral-100 md:flex-row">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-12 md:grid-cols-[1fr,_175px,_175px,_175px]">
        <div className="flex flex-col items-start gap-4">
          <div className="relative">
            <div className="text-3xl font-bold">upaaye.</div>
          </div>
        </div>

        <div className="space-y-4">
          <span className="block text-sm font-bold">Socials</span>
          <Link
            href="#"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Instagram
          </Link>
          <Link
            href="#"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Twitter
          </Link>
          <Link
            href="#"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Something else
          </Link>
        </div>

        <div className="space-y-4">
          <span className="block text-sm font-bold">Site</span>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Home
          </Link>
          <Link
            href="/solutions"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Solutions
          </Link>
          <Link
            href="/about"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Contact
          </Link>
        </div>
        <div className="space-y-4">
          <span className="block text-sm font-bold">Legal</span>
          <Link
            href="/privacy-policy"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-uppaye"
          >
            Terms
          </Link>
        </div>
      </div>
      <div className="-mx-4 mt-12 border-t-[1px] border-neutral-700 p-4">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-center gap-4 text-xs text-neutral-500 sm:flex-row">
          <span>© {new Date().getFullYear()} upaaye. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
