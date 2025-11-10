import { Code, Cpu, Cog, Building, Zap, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Departments = () => {
  const departments = [
    {
      icon: Code,
      name: "Computer Science & Engineering",
      short: "CSE",
      description: "Software development, algorithms, data structures, web technologies, and cloud computing",
      intake: "120 seats",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cpu,
      name: "Electronics & Communication",
      short: "ECE",
      description: "Digital electronics, signal processing, telecommunications, and embedded systems",
      intake: "90 seats",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Cog,
      name: "Mechanical Engineering",
      short: "ME",
      description: "Thermodynamics, manufacturing, CAD/CAM, robotics, and automotive engineering",
      intake: "90 seats",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Building,
      name: "Civil Engineering",
      short: "CE",
      description: "Structural design, construction management, environmental engineering, and urban planning",
      intake: "60 seats",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: Zap,
      name: "Electrical Engineering",
      short: "EEE",
      description: "Power systems, renewable energy, control systems, and electrical machines",
      intake: "60 seats",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Brain,
      name: "AI & Machine Learning",
      short: "AIML",
      description: "Deep learning, neural networks, NLP, computer vision, and intelligent systems",
      intake: "60 seats",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section id="departments" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
          <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            Our Departments
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Choose Your Path to Success
          </h2>
          <p className="text-lg text-muted-foreground">
            Six specialized departments offering cutting-edge programs to prepare you for the future of technology and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <Card 
              key={index}
              className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`h-2 bg-gradient-to-r ${dept.color}`} />
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${dept.color} shadow-lg`}>
                    <dept.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="font-semibold">
                    {dept.short}
                  </Badge>
                </div>
                <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                  {dept.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {dept.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-sm font-medium text-primary">{dept.intake}</span>
                  <button className="text-sm font-medium text-primary hover:underline">
                    Learn More →
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Programs Overview */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-secondary/50 rounded-xl">
            <h3 className="text-3xl font-bold text-primary mb-2">B.Tech</h3>
            <p className="text-sm text-muted-foreground">4-year undergraduate programs</p>
          </div>
          <div className="text-center p-6 bg-secondary/50 rounded-xl">
            <h3 className="text-3xl font-bold text-primary mb-2">M.Tech</h3>
            <p className="text-sm text-muted-foreground">2-year postgraduate programs</p>
          </div>
          <div className="text-center p-6 bg-secondary/50 rounded-xl">
            <h3 className="text-3xl font-bold text-primary mb-2">Ph.D</h3>
            <p className="text-sm text-muted-foreground">Research & doctoral programs</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Departments;
