import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Brain, Wrench } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Python3", "C/C++", "JavaScript", "HTML", "CSS", "TypeScript"],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: ["PyTorch", "Scikit-Learn", "LangChain", "RAG Systems", "Agent Development", "NLP"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Database,
    skills: ["React.js", "Next.js", "FastAPI", "Node.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "VS Code", "Jupyter Notebook", "Docker", "Vercel", "GitHub Actions"],
  },
]

const achievements = [
  { title: "Runner-up, BharatCon", date: "Feb 2025" },
  { title: "1st Rank, GDSC Coding Competition", date: "Jan 2025" },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Skills & Achievements</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technical expertise and recognition in the field of AI and software development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary">
                    <IconComponent className="h-5 w-5" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8 text-primary">Recent Achievements</h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-6 text-center">
                  <h4 className="font-semibold text-foreground mb-2">{achievement.title}</h4>
                  <p className="text-muted-foreground text-sm">{achievement.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
