import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroIllustration from "@/assets/hero-illustration.png";

const EntryScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero Image Section */}
      <div className="flex-1 relative overflow-hidden min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] w-full">
        <img 
          src={heroIllustration} 
          alt="Luxury hotel entrance" 
          style={{
            animationDelay: "0.1s",
            animationFillMode: "forwards"
          }} 
          className="absolute inset-0 w-full h-full object-cover object-center opacity-0 animate-fade-in shadow-none" 
        />
        {/* Gradient fade from image to black - responsive height */}
        <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 md:h-48 lg:h-56 bg-gradient-to-t from-black via-black/90 to-transparent z-10" />
      </div>

      {/* Content Section */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 pb-6 sm:pb-8 md:pb-10 lg:pb-12 space-y-4 sm:space-y-5 md:space-y-6 relative z-20 -mt-20 sm:-mt-24 md:-mt-28 lg:-mt-32 bg-[#4b535d]">
        <div className="space-y-2 sm:space-y-3 text-center">
          <h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold opacity-0 animate-fade-up" 
            style={{
              animationDelay: "0.3s",
              animationFillMode: "forwards",
              color: "#fdef34"
            }}
          >
            Welcome To Banjara
          </h1>
          <p 
            className="text-base sm:text-lg md:text-xl font-display opacity-0 animate-fade-up" 
            style={{
              animationDelay: "0.4s",
              animationFillMode: "forwards",
              color: "#967940"
            }}
          >
            Set Up My Hotel
          </p>
        </div>

        <p 
          style={{
            animationDelay: "0.5s",
            animationFillMode: "forwards"
          }} 
          className="text-center leading-relaxed max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto opacity-0 animate-fade-up text-sidebar-border text-sm sm:text-base md:text-lg px-2"
        >
          Transform your Resort, Hotel, Restaurant, Cafe, Kiosk or Bar into a professionally managed hospitality business.
        </p>

        <div 
          className="pt-2 sm:pt-3 md:pt-4 opacity-0 animate-fade-up" 
          style={{
            animationDelay: "0.6s",
            animationFillMode: "forwards"
          }}
        >
          <Button 
            onClick={() => navigate("/home")} 
            variant="hero" 
            size="xl" 
            className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto text-sm sm:text-base md:text-lg py-4 sm:py-5 md:py-6"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EntryScreen;