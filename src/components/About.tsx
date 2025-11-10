import { Building2, Award, Globe, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Building2,
      title: "State-of-the-Art Infrastructure",
      description: "Modern labs, smart classrooms, and research facilities equipped with latest technology",
    },
    {
      icon: Award,
      title: "AICTE Approved",
      description: "Accredited by AICTE and affiliated with top universities for quality assurance",
    },
    {
      icon: Globe,
      title: "Global Collaborations",
      description: "Partnerships with international institutions and industry leaders",
    },
    {
      icon: Users,
      title: "Experienced Faculty",
      description: "Highly qualified professors with industry experience and research excellence",
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
          <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Excellence in Engineering Education
          </h2>
          <p className="text-lg text-muted-foreground">
            For over 25 years, we've been at the forefront of engineering education, nurturing talent and fostering innovation to create future industry leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <Card 
              key={index} 
              className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="p-3 bg-gradient-to-br from-primary to-primary-glow rounded-xl w-fit">
                  <item.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Leadership Section */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="border-none shadow-lg overflow-hidden group">
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary-glow/10 flex items-center justify-center">
              <Users className="h-24 w-24 text-primary/30" />
            </div>
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-1">Dr. Rajesh Kumar</h3>
              <p className="text-sm text-primary mb-2">Principal</p>
              <p className="text-sm text-muted-foreground">Ph.D. in Computer Science, 30+ years experience</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg overflow-hidden group">
            <div className="aspect-square bg-gradient-to-br from-accent/10 to-accent/20 flex items-center justify-center">
              <Users className="h-24 w-24 text-accent/30" />
            </div>
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-1">Dr. Priya Sharma</h3>
              <p className="text-sm text-primary mb-2">Vice Principal (Academic)</p>
              <p className="text-sm text-muted-foreground">Ph.D. in Electronics, Research Excellence Awardee</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg overflow-hidden group">
            <div className="aspect-square bg-gradient-to-br from-primary-glow/10 to-primary/10 flex items-center justify-center">
              <Users className="h-24 w-24 text-primary/30" />
            </div>
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-1">Prof. Amit Patel</h3>
              <p className="text-sm text-primary mb-2">Dean of Students</p>
              <p className="text-sm text-muted-foreground">M.Tech in Mechanical, 25+ years teaching</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
