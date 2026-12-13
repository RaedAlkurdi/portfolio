import raedPhoto from "@/assets/raed.png";

export function HeroPhoto() {
  return (
    <img
      src={raedPhoto}
      alt="Raed Alkurdi"
      loading="lazy"
      className="hero-photo w-full object-cover object-bottom"
    />
  );
}
