import avatar from '../assets/me.jpg';
export default function Hero() {
  return (
    <section
      id="about"
      className="flex flex-col-reverse items-center justify-between gap-10 py-12 md:flex-row md:py-16"
    >
      <div className="max-w-xl text-center md:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/60 px-4 py-2 text-sm font-semibold text-sky-800 shadow-sm dark:border-slate-700 dark:bg-slate-800/70 dark:text-sky-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Welcome to my portfolio
        </span>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-800 sm:text-5xl lg:text-6xl dark:text-white">
          Chào mừng đến với
          <span className="mt-2 block text-sky-600 dark:text-sky-400">
            không gian dự án của mình!
          </span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Mình là Nguyễn Thị Mai Linh.
          Hiện đang là sinh viên năm 4 - Vật lý Tin học - Trường Đại học Khoa học Tự nhiên.
        </p>

        <div className="mt-7 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-sky-500 px-6 py-3 font-bold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-1 hover:bg-sky-600"
          >
            Khám phá dự án
          </a>

          <a
            href="#contact"
            className="rounded-full border border-slate-300 bg-white/60 px-6 py-3 font-bold transition hover:border-sky-400 hover:bg-white dark:border-slate-600 dark:bg-slate-800/60 dark:hover:bg-slate-700"
          >
            Liên hệ mình
          </a>
        </div>
      </div>
      <div className="relative shrink-0">
        <div className="pointer-events-none absolute -inset-4 rotate-6 rounded-[48px] border border-sky-300/60 bg-sky-500/10 blur-sm dark:border-sky-400/20 dark:bg-sky-400/10" />
        <div className="pointer-events-none absolute -inset-2 -rotate-3 rounded-[44px] border-2 border-white/80 shadow-lg dark:border-slate-600/80" />
        <img
          src={avatar}
          alt="Ảnh chân dung Nguyễn Thị Mai Linh"
          className="relative h-60 w-60 rounded-[38px] border-4 border-white/90 object-cover shadow-2xl shadow-sky-900/20 transition duration-500 hover:-translate-y-1 hover:rotate-1 dark:border-slate-700/90 dark:shadow-slate-950/40 sm:h-72 sm:w-72"
        />
      </div>
    </section>
  );
}
