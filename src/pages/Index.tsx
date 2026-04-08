import bgImage from "@/assets/bg.jpeg";
import birdLeft from "@/assets/bird_left.png";
import boy from "@/assets/boy.png";
import girl from "@/assets/girl.png";
import NakathCard from "@/components/NakathCard";

const nakathData = [
  {
    sinhala: "පුරණ පුන් කලස තැබීම",
    tamil: "பூரண கும்பம் வைத்தல்",
    time: "2025 අප්‍රේල් 13 - පෙ.ව. 6:17",
    description: "Placing the Pot of Prosperity",
    icon: "🏺",
  },
  {
    sinhala: "සූර්යා මංගල්‍යය / පුණ්‍ය කාලය ආරම්භය",
    tamil: "சூரிய மங்கல்யம் / புண்ணிய காலம் ஆரம்பம்",
    time: "2025 අප්‍රේල් 13 - පෙ.ව. 8:17",
    description: "Commencement of Auspicious Period",
    icon: "☀️",
  },
  {
    sinhala: "අලුත් අවුරුදු උදාව",
    tamil: "புத்தாண்டு பிறப்பு",
    time: "2025 අප්‍රේල් 14 - පෙ.ව. 2:03",
    description: "Dawning of the New Year",
    icon: "🌅",
  },
  {
    sinhala: "පුණ්‍ය කාලය අවසානය",
    tamil: "புண்ணிய காலம் முடிவு",
    time: "2025 අප්‍රේල් 14 - පෙ.ව. 8:17",
    description: "End of Auspicious Period",
    icon: "🕐",
  },
  {
    sinhala: "හිස තෙල් ගෑම",
    tamil: "எண்ணெய் தேய்த்தல்",
    time: "2025 අප්‍රේල් 16 - පෙ.ව. 7:57",
    description: "Anointing of Oil",
    icon: "💆",
  },
  {
    sinhala: "ලිප් ගිනි මොළවීම",
    tamil: "அடுப்பு மூட்டுதல்",
    time: "2025 අප්‍රේල් 14 - පෙ.ව. 8:47",
    description: "Lighting the Hearth",
    icon: "🔥",
  },
  {
    sinhala: "වැඩ ඇල්ලීම",
    tamil: "தொழில் தொடங்குதல்",
    time: "2025 අප්‍රේල් 16 - පෙ.ව. 8:35",
    description: "Commencement of Work",
    icon: "💼",
  },
  {
    sinhala: "මුදල් හා ආහාර ගනුදෙනු",
    tamil: "பணம் மற்றும் உணவு பரிவர்த்தனை",
    time: "2025 අප්‍රේල් 14 - පෙ.ව. 9:07",
    description: "Financial & Food Transactions",
    icon: "🍚",
  },
];

const Index = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Birds at top */}
      <div className="absolute top-4 left-8 md:left-16 w-16 md:w-24 animate-float z-10">
        <img src={birdLeft} alt="Bird" className="w-full" />
      </div>
      <div className="absolute top-4 right-8 md:right-16 w-16 md:w-24 animate-float-delayed z-10 -scale-x-100">
        <img src={birdLeft} alt="Bird" className="w-full" />
      </div>

      {/* Girl on left */}
      <div className="hidden md:block fixed bottom-0 left-0 w-40 lg:w-52 z-20">
        <img src={girl} alt="Girl" className="w-full" />
      </div>

      {/* Boy on right */}
      <div className="hidden md:block fixed bottom-0 right-0 w-40 lg:w-52 z-20 -scale-x-100">
        <img src={boy} alt="Boy" className="w-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 py-12 md:py-16">
        {/* Title */}
        <div className="text-center mb-8 md:mb-10 animate-fade-in-up">
          <p className="text-accent text-sm md:text-base tracking-widest mb-2">✦ 2025 ✦</p>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            සිංහල හා දෙමළ
          </h1>
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-primary mt-1">
            අලුත් අවුරුදු නකත් සිට්ටුව
          </h2>
          <p className="text-secondary text-sm md:text-lg mt-2">
            சிங்கள & தமிழ் புத்தாண்டு நற்காலம்
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-accent/50"></span>
            <span className="text-accent animate-sparkle">✦</span>
            <span className="h-px w-12 bg-accent/50"></span>
          </div>
        </div>

        {/* Nakath Grid */}
        <div className="w-full max-w-4xl mx-auto md:px-16 lg:px-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nakathData.map((item, index) => (
              <div
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <NakathCard {...item} />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <p className="text-primary font-semibold text-base md:text-lg">
            🌸 සුභ අලුත් අවුරුද්දක් වේවා! 🌸
          </p>
          <p className="text-muted-foreground text-sm">
            இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
