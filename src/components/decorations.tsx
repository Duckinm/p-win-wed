export function Logo() {
  return (
    <div className="pointer-events-none mb-4">
      <div className="w-[120px] h-[120px] md:w-[150px] md:h-[150px] rounded-full overflow-hidden shadow-[0_4px_40px_rgba(255,255,0,0.2)]">
        <img
          src="/toon_win_logo.png"
          alt="Win & Toon Wedding Logo"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
