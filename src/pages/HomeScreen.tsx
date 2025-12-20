import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import jobIllustration from "@/assets/job-illustration.png";
import staffIllustration from "@/assets/staff-illustration.png";
import kitchenIllustration from "@/assets/kitchen-illustration.png";
import ccgIllustration from "@/assets/ccg-illustration.png";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  path: string;
  delay: string;
}

const CategoryCard = ({ title, description, image, path, delay }: CategoryCardProps) => {
  const navigate = useNavigate();

  return (
    <Card 
      className="hover:shadow-elevated hover:scale-[1.02] cursor-pointer group overflow-hidden animate-fade-up"
      style={{ animationDelay: delay }}
      onClick={() => navigate(path)}
    >
      <div className="flex items-center gap-4 p-4">
        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-secondary">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="flex-1 min-w-0">
          <CardTitle className="text-lg mb-1">{title}</CardTitle>
          <CardDescription className="line-clamp-2">{description}</CardDescription>
        </div>
        <Button variant="card" size="sm" className="flex-shrink-0">
          Apply
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </Card>
  );
};

const HomeScreen = () => {
  const categories = [
    {
      title: "Looking For Job",
      description: "Actively seeking new employment opportunities in hospitality.",
      image: jobIllustration,
      path: "/apply/job",
    },
    {
      title: "Looking For Staff",
      description: "Currently recruiting skilled hospitality staff for your hotel.",
      image: staffIllustration,
      path: "/apply/staff",
    },
    {
      title: "Looking For Kitchen Equipment",
      description: "Explore premium kitchen solutions for your hotel.",
      image: kitchenIllustration,
      path: "/apply/kitchen",
    },
    {
      title: "Looking For CCG",
      description: "Cutlery, Crockery & Glassware requirements.",
      image: ccgIllustration,
      path: "/apply/ccg",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-6 pt-8 pb-6">
        <h1 
          className="text-2xl font-display font-bold text-foreground animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Banjara
        </h1>
        <p 
          className="text-muted-foreground mt-1 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          What are you looking for?
        </p>
      </header>

      {/* Category Cards */}
      <main className="px-6 pb-8 space-y-4">
        {categories.map((category, index) => (
          <CategoryCard
            key={category.path}
            {...category}
            delay={`${0.3 + index * 0.1}s`}
          />
        ))}
      </main>
    </div>
  );
};

export default HomeScreen;
