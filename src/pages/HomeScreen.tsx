import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import banjaraLogo from "@/assets/banjara-logo.png";
import jobIllustration from "@/assets/job-illustration.png";
import staffIllustration from "@/assets/staff-illustration.png";
import kitchenIllustration from "@/assets/kitchen-illustration.png";
import ccgIllustration from "@/assets/ccg-illustration.png";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  path: string;
  bgColor: string;
  delay: string;
}

const CategoryCard = ({ title, description, image, path, bgColor, delay }: CategoryCardProps) => {
  const navigate = useNavigate();

  return (
    <div 
      className={`rounded-2xl p-4 cursor-pointer group animate-fade-up ${bgColor}`}
      style={{ animationDelay: delay }}
      onClick={() => navigate(path)}
    >
      <div className="flex items-start gap-3">
        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-white/50">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground mb-0.5">{title}</h3>
          <p className="text-sm text-muted-foreground leading-snug">{description}</p>
          <Button 
            variant="default" 
            size="sm" 
            className="mt-2 h-8 px-4 text-sm rounded-full"
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

interface PersonCardProps {
  name: string;
  image: string;
}

const PersonCard = ({ name, image }: PersonCardProps) => (
  <div className="flex flex-col items-center gap-2 min-w-[100px]">
    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/20">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <span className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
      {name}
    </span>
  </div>
);

interface ResortCardProps {
  name: string;
  logo: string;
}

const ResortCard = ({ name, logo }: ResortCardProps) => (
  <div className="flex flex-col items-center gap-2 min-w-[100px]">
    <div className="w-20 h-20 rounded-full overflow-hidden bg-white border border-border flex items-center justify-center p-2">
      <img src={logo} alt={name} className="w-full h-full object-contain" />
    </div>
    <span className="text-xs font-medium bg-accent text-accent-foreground px-3 py-1 rounded-full">
      {name}
    </span>
  </div>
);

const HomeScreen = () => {
  const occupiedRef = useRef<HTMLDivElement>(null);
  const resortsRef = useRef<HTMLDivElement>(null);

  const categories = [
    {
      title: "Looking For Job ?",
      description: "Actively seeking new employment opportunities.",
      image: jobIllustration,
      path: "/apply/job",
      bgColor: "bg-purple-100",
    },
    {
      title: "Looking For Staff ?",
      description: "Currently recruiting talented individuals to join our dynamic team.",
      image: staffIllustration,
      path: "/apply/staff",
      bgColor: "bg-green-100",
    },
    {
      title: "Looking For Kitchen Equipment ?",
      description: "Explore our extensive range for premium solutions tailored to your culinary needs.",
      image: kitchenIllustration,
      path: "/apply/kitchen",
      bgColor: "bg-yellow-100",
    },
    {
      title: "Looking For CCG ?",
      description: "Actively seeking CCG solutions to enhance food presentation and services experience.",
      image: ccgIllustration,
      path: "/apply/ccg",
      bgColor: "bg-orange-100",
    },
  ];

  // Placeholder data for occupied people
  const occupiedPeople = [
    { name: "Pankaj Namdev", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
    { name: "Kiran Yadav", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" },
    { name: "Nisha", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
    { name: "Rahul Singh", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face" },
  ];

  // Placeholder data for verified resorts
  const verifiedResorts = [
    { name: "Swaram", logo: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=150&h=150&fit=crop" },
    { name: "Rudraksh", logo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=150&h=150&fit=crop" },
    { name: "Bagicha", logo: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=150&h=150&fit=crop" },
    { name: "Palm Resort", logo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=150&h=150&fit=crop" },
  ];

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -150 : 150;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-3 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <img src={banjaraLogo} alt="Banjara" className="w-10 h-10 rounded-lg object-contain" />
          <h1 className="text-xl font-display font-bold text-foreground">Home</h1>
        </div>
      </header>

      {/* Category Cards */}
      <main className="px-5 pb-6 space-y-3">
        {categories.map((category, index) => (
          <CategoryCard
            key={category.path}
            {...category}
            delay={`${0.2 + index * 0.1}s`}
          />
        ))}
      </main>

      {/* Divider */}
      <div className="flex justify-center gap-1 py-4">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
        ))}
      </div>

      {/* Occupied People Section */}
      <section className="px-5 pb-6 animate-fade-up" style={{ animationDelay: "0.6s" }}>
        <div className="bg-muted/50 rounded-2xl p-4">
          <h2 className="text-lg font-semibold text-foreground mb-1">Occupied People</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Engaged individuals with busy schedules managing multiple responsibilities.
          </p>
          <div className="relative">
            <button 
              onClick={() => scroll(occupiedRef, 'left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div 
              ref={occupiedRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide py-2 px-8"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {occupiedPeople.map((person) => (
                <PersonCard key={person.name} {...person} />
              ))}
            </div>
            <button 
              onClick={() => scroll(occupiedRef, 'right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Verified Resorts Section */}
      <section className="px-5 pb-8 animate-fade-up" style={{ animationDelay: "0.7s" }}>
        <div className="bg-muted/50 rounded-2xl p-4">
          <h2 className="text-lg font-semibold text-foreground mb-1">Verified Resorts</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Discover peace of mind with our collection of verified resorts, ensuring a reliable and enjoyable getaway experience.
          </p>
          <div className="relative">
            <button 
              onClick={() => scroll(resortsRef, 'left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div 
              ref={resortsRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide py-2 px-8"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {verifiedResorts.map((resort) => (
                <ResortCard key={resort.name} {...resort} />
              ))}
            </div>
            <button 
              onClick={() => scroll(resortsRef, 'right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
