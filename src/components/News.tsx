import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingUp, Award, Megaphone } from "lucide-react";

const News = () => {
  const newsItems = [
    {
      category: "Achievement",
      icon: Award,
      title: "Students Win National Hackathon",
      description: "CSE department students secured 1st place at the National Tech Innovation Challenge 2025.",
      date: "Jan 15, 2025",
      color: "bg-yellow-500",
    },
    {
      category: "Placement",
      icon: TrendingUp,
      title: "Record Placement Season",
      description: "95% placement achieved with highest package of ₹28 LPA from top tech companies.",
      date: "Jan 10, 2025",
      color: "bg-green-500",
    },
    {
      category: "Event",
      icon: Megaphone,
      title: "Annual Tech Fest 2025",
      description: "Registration open for our flagship technical festival featuring workshops and competitions.",
      date: "Jan 5, 2025",
      color: "bg-blue-500",
    },
    {
      category: "Research",
      icon: Award,
      title: "Faculty Research Published",
      description: "Dr. Sharma's AI research paper accepted in prestigious international journal.",
      date: "Dec 28, 2024",
      color: "bg-purple-500",
    },
  ];

  const announcements = [
    "B.Tech Admissions 2025 open - Apply by March 31st",
    "Mid-semester examinations from February 10-20",
    "Industrial visit to tech parks scheduled for January 25",
    "Guest lecture by industry expert on AI trends - Jan 22",
  ];

  return (
    <section id="news" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-slide-up">
          <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            Latest Updates
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            News & Announcements
          </h2>
          <p className="text-lg text-muted-foreground">
            Stay informed about the latest happenings, achievements, and events at our college.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Cards */}
          <div className="lg:col-span-2 space-y-6">
            {newsItems.map((item, index) => (
              <Card 
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 ${item.color} rounded-lg`}>
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <Badge variant="secondary">{item.category}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {item.date}
                    </div>
                  </div>
                  <CardTitle className="text-xl hover:text-primary transition-colors cursor-pointer">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                  <button className="mt-4 text-sm font-medium text-primary hover:underline">
                    Read More →
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Announcements Sidebar */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-primary" />
                  Notice Board
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {announcements.map((announcement, index) => (
                  <div 
                    key={index}
                    className="p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors cursor-pointer border-l-4 border-primary"
                  >
                    <p className="text-sm font-medium">{announcement}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <button className="w-full text-left text-sm font-medium text-primary hover:underline py-2">
                  Academic Calendar
                </button>
                <button className="w-full text-left text-sm font-medium text-primary hover:underline py-2">
                  Download Syllabus
                </button>
                <button className="w-full text-left text-sm font-medium text-primary hover:underline py-2">
                  Previous Year Papers
                </button>
                <button className="w-full text-left text-sm font-medium text-primary hover:underline py-2">
                  Fee Structure
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
