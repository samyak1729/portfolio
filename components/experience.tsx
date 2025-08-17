import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, MapPin } from "lucide-react"

const experiences = [
  {
    title: "AI Engineer",
    company: "Anix AI",
    period: "Jun 2025 – Present",
    location: "Remote",
    description: [
      "Built mystory, an agent-first publishing platform that automated editorial workload, saving 70% time",
      "Assisted in brainstorming and verifying agentic system designs, boosting organizational impact",
      "Set up evaluations using Braintrust, Arize Phoenix, and built a human-in-the-loop feedback dashboard",
    ],
    technologies: ["Python", "AI Agents", "Braintrust", "Arize Phoenix", "ML Engineering"],
  },
  {
    title: "Cybersecurity Intern",
    company: "CDAC Noida",
    period: "Dec 2024 – Jan 2025",
    location: "Remote",
    description: [
      "Participated in Cybergyan program with hands-on experience in network security",
      "Conducted vulnerability assessment and threat analysis using industry tools",
      "Researched and presented on File Inclusion Attacks with mitigation strategies",
    ],
    technologies: ["Nmap", "Wireshark", "OLAP", "Network Security", "Vulnerability Assessment"],
  },
  {
    title: "Project Coordinator & Developer",
    company: "ITSA",
    period: "Aug 2023 – Present",
    location: "Remote",
    description: [
      "Led entire project lifecycle from requirements gathering to execution",
      "Built a comprehensive resource hub for students",
      "Coordinated UI and backend integration using Git & GitHub",
    ],
    technologies: ["Project Management", "Full-Stack Development", "Git", "GitHub"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My professional journey in AI engineering and technology development
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-primary">{exp.title}</CardTitle>
                    <p className="text-lg font-semibold text-foreground">{exp.company}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
