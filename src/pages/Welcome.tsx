import bgImage from "@/assets/bg.jpeg";
import birdLeft from "@/assets/bird_left.png";
import boy from "@/assets/boy.png";
import girl from "@/assets/girl.png";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden flex flex-col items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Birds */}
      <div className="absolute top-6 left-10 md:left-20 w-14 md:w-20 animate-float z-10">
        <img src={birdLeft} alt="Bird" className="w-full" />
      </div>
      <div className="absolute top-6 right-10 md:right-20 w-14 md:w-20 animate-float-delayed z-10 -scale-x-100">
        <img src={birdLeft} alt="Bird" className="w-full" />
      </div>

      {/* Sparkle decorations */}
      <div className="absolute top-20 left-1/4 text-accent/40 text-2xl animate-sparkle">✦</div>
      <div className="absolute top-32 right-1/3 text-accent/30 text-lg animate-sparkle" style={{ animationDelay: "0.7s" }}>✦</div>
      <div className="absolute bottom-40 left-1/3 text-accent/30 text-xl animate-sparkle" style={{ animationDelay: "1.4s" }}>✦</div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Year badge */}
        <div className="animate-fade-in-up mb-6">
          <span className="inline-block bg-accent/15 border border-accent/30 text-accent-foreground px-5 py-1.5 rounded-full text-sm tracking-[0.3em] font-semibold">
            ✦ 2025 ✦
          </span>
        </div>

        {/* Characters row */}
        <div className="flex items-end justify-center gap-4 md:gap-10 mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="w-28 md:w-44 lg:w-52">
            <img src={girl} alt="Girl greeting" className="w-full drop-shadow-lg" />
          </div>

          {/* Center greeting text */}
          <div className="flex flex-col items-center pb-8 md:pb-16">
            <p className="text-accent text-3xl md:text-5xl mb-2">🌸</p>
            <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-primary leading-snug">
              සුභ අලුත්
              <br />
              අවුරුද්දක් වේවා!
            </h1>
            <div className="flex items-center gap-2 my-3">
              <span className="h-px w-8 md:w-14 bg-accent/50"></span>
              <span className="text-accent text-sm">✦</span>
              <span className="h-px w-8 md:w-14 bg-accent/50"></span>
            </div>
            <p className="text-secondary text-sm md:text-lg font-medium">
              இனிய புத்தாண்டு
              <br />
              நல்வாழ்த்துக்கள்!
            </p>
            <p className="text-muted-foreground text-xs md:text-sm mt-2">
              Happy Sinhala & Tamil New Year
            </p>
          </div>

          <div className="w-28 md:w-44 lg:w-52 -scale-x-100">
            <img src={boy} alt="Boy greeting" className="w-full drop-shadow-lg" />
          </div>
        </div>

        {/* CTA Button */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={() => navigate("/nakath")}
            className="group bg-primary/90 hover:bg-primary text-primary-foreground px-8 py-3 rounded-full text-sm md:text-base font-semibold tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
          >
            නකත් සිට්ටුව බලන්න
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </button>
          <p className="text-muted-foreground text-xs mt-2">View Auspicious Times</p>
        </div>
      </div>

      {/* Bottom mandala decorations */}
      <div className="absolute bottom-0 left-0 w-32 md:w-48 opacity-20">
        <svg viewBox="0 0 200 200" className="w-full text-accent">
          <circle cx="0" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="0" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="0" cy="200" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-32 md:w-48 opacity-20">
        <svg viewBox="0 0 200 200" className="w-full text-accent">
          <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </div>
  );
};

export default Welcome;
