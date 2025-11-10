import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, BookOpen } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="inline-block">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                AICTE Approved | Government Institution
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Shaping Future
              <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent"> Engineers</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Premier government engineering institution offering world-class education in Computer Science, Electronics, Mechanical, Civil, Electrical Engineering, and AI & ML.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-xl transition-all duration-300 group"
              >
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Explore Programs
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <p className="text-3xl font-bold">25+</p>
                <p className="text-sm text-muted-foreground">Years Legacy</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="h-5 w-5" />
                </div>
                <p className="text-3xl font-bold">3000+</p>
                <p className="text-sm text-muted-foreground">Students</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>
                <p className="text-3xl font-bold">6</p>
                <p className="text-sm text-muted-foreground">Departments</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image Placeholder */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 via-primary-glow/20 to-accent/20 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <GraduationCap className="h-32 w-32 mx-auto text-primary opacity-50" />
                  <p className="text-muted-foreground">Campus Image</p>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent rounded-full blur-2xl opacity-50" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary rounded-full blur-2xl opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Import missing icon
import { GraduationCap } from "lucide-react";

export default Hero;
