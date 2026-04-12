import kiri from "@/assets/kiri.jpeg";

interface NakathCardProps {
  sinhala: string;
  tamil: string;
  time: string;
  description: string;
  icon: string;
}

const NakathCard = ({ sinhala, tamil, time, description, icon }: NakathCardProps) => {
  return (
    <div className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 md:p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="text-base md:text-lg font-bold text-primary">{sinhala}</h3>
      <p className="text-sm text-muted-foreground mb-1">{tamil}</p>
      
      <div className="my-3 overflow-hidden rounded-md border border-border/50 shadow-inner">
        <img 
          src={kiri} 
          alt="Kiri" 
          loading="lazy"
          className="w-full h-64 md:h-80 lg:h-96 object-cover hover:scale-105 transition-transform duration-700"
        />
      </div>

      <p className="text-accent font-semibold text-sm md:text-base">{time}</p>
      <p className="text-xs text-muted-foreground mt-1">{description}</p>
    </div>
  );
};

export default NakathCard;
