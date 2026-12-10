import Logo from "../ui/Logo";

export default function AuthBranding() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-[#101014]/10 to-[#101014]/25" />

      <div className="absolute left-6 top-6 transition-opacity hover:opacity-80">
        <Logo dark imgClassName="h-8" />
      </div>

      <div className="absolute bottom-8 left-6 right-6 lg:left-8 lg:right-8">
        <h1 className="font-display text-[26px] font-bold tracking-tight text-white">
          Welcome to RentalEase
        </h1>

        <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-white/85">
          Discover the ultimate solution for effortless property management.
          <br className="hidden sm:block" />
          Streamline your rental processes and enjoy peace of mind with
          RentalEase.
        </p>
      </div>
    </section>
  );
}
