import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroIllustration from "@/assets/hero-illustration.png";

const EntryScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#3f424f]">
      {/* Hero Image Section */}
      <div className="relative w-full" style={{ height: '60vh' }}>
        <img
          src={heroIllustration}
          alt="Luxury hotel entrance"
          style={{
            animationDelay: "0.1s",
            animationFillMode: "forwards"
          }}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-0 animate-fade-in"
        />
        {/* Gradient fade at top */}
        <div className="absolute top-0 left-0 right-0 h-[15vh] bg-gradient-to-t from-transparent to-[#3f424f] z-10" />
        {/* Gradient fade at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[15vh] bg-gradient-to-b from-transparent to-[#3f424f] z-10" />
      </div>

      {/* Content Section */}
      <div className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 pb-8 sm:pb-10 md:pb-12 pt-4 sm:pt-6 space-y-4 sm:space-y-5 md:space-y-6 relative z-20 bg-[#3f424f]">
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
              color: "#c4a866"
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
          className="text-sm sm:text-base md:text-lg text-center leading-relaxed max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto opacity-0 animate-fade-up text-sidebar-border px-2"
        >
          Transform your Resort, Hotel, Restaurant, Cafe, Kiosk or Bar into a professionally managed hospitality business.
        </p>

        <div
          className="pt-2 sm:pt-3 md:pt-4 opacity-0 animate-fade-up max-w-xs sm:max-w-sm md:max-w-md mx-auto"
          style={{
            animationDelay: "0.6s",
            animationFillMode: "forwards"
          }}
        >
          <Button
            onClick={() => navigate("/home")}
            variant="hero"
            size="xl"
            className="w-full text-sm sm:text-base md:text-lg"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EntryScreen;