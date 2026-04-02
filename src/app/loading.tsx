export default function Loading() {
  return (
    <div className="section-padding">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse rounded-[34px] bg-[linear-gradient(135deg,#dfe5f7,#eef2fb)] p-10 sm:p-14">
          <div className="h-4 w-36 rounded-full bg-white/70" />
          <div className="mt-6 h-10 max-w-3xl rounded-full bg-white/70" />
          <div className="mt-4 h-10 max-w-2xl rounded-full bg-white/60" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="h-28 rounded-[28px] bg-white/70" />
            <div className="h-28 rounded-[28px] bg-white/70" />
            <div className="h-28 rounded-[28px] bg-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
