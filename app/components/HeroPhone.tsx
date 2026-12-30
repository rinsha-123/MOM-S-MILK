
import Image from "next/image";

function HeroPhone() {
  return (
    <div className="hero-phone">
      <Image
        src="/phone-mockup.png"
        alt="Mom's Milk mobile app phone mockup"
        width={340}
        height={712}
        priority
        className="mobile-dashboard-image"
      />
    </div>
  );
}

export default HeroPhone;
