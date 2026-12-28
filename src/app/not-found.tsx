import Link from "next/link";
import { FiArrowLeft, FiFolder } from "react-icons/fi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="relative z-10 flex min-h-[calc(100vh-10rem)] items-center justify-center px-6 pb-16 pt-32">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <p className="mono-font text-sm font-bold uppercase tracking-[0.25em] text-primary">
            404 Error
          </p>

          <h1 className="heading-font mt-3 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Page Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            The page or project you are looking for does not exist or may have been moved.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-bold text-white transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              <FiArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
              Back to Home
            </Link>

            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-all hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <FiFolder aria-hidden="true" className="h-4 w-4 shrink-0" />
              View Projects
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
