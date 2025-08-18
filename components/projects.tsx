import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Lock } from "lucide-react"

const projects = [
  {
    title: "Deep Research Agent from Scratch",
    description:
      "Open-source research agent designed to dig deep across the internet to answer complex research problems. Built with modern AI technologies and web scraping capabilities.",
    technologies: ["Python3", "Tavily", "Firecrawl", "FastAPI", "Next.js"],
    status: "Private / Ongoing",
    isPrivate: true,
    date: "Jul 2024",
    image: "/projects/deep-research-agent.png",
  },
  {
    title: "RAG App for Startup Documents",
    description:
      "Scalable document retrieval system using RAG principles. Features advanced embedding techniques and multi-modal document processing with OCR capabilities.",
    technologies: ["Mistral NeMo 12B", "LangChain", "Cohere Embeddings", "ColBERTv2", "FAISS", "PyPDF2", "PyTesseract"],
    status: "Ongoing",
    isPrivate: false,
    date: "Ongoing",
    image: "/projects/rag-app-startup-docs.png",
  },
  {
    title: "AI Voice Agency Landing Page",
    description:
      "Modern, responsive landing page for an AI-driven voice agency. Features clean design, smooth animations, and optimized performance.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    isPrivate: false,
    date: "2024",
    link: "https://ai-voice-agency-delta.vercel.app/",
    image: "/projects/ai-voice-agency.png",
  },
  {
    title: "Presage – Biotech Startup Landing Page",
    description:
      "Professional landing page for Presage, a biotech-focused startup. Emphasizes scientific credibility and modern design principles.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    status: "Completed",
    isPrivate: false,
    date: "2024",
    link: "https://presage.vercel.app",
    image: "/projects/presage-biotech.png",
  },
  {
    title: "AI Content Manager (Consume Wisely)",
    description:
      "AI-powered content management tool designed for responsible digital consumption. Helps users curate and manage their digital content intake.",
    technologies: ["Python", "Machine Learning", "React", "Node.js"],
    status: "Ongoing",
    isPrivate: false,
    date: "Ongoing",
    image: "/projects/ai-content-manager.png",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my work in AI, machine learning, and web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <CardHeader>
                {project.image && (
                  <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                    <Image
                      src={project.image}
                      alt={project.title}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-4 pt-4">
                  <CardTitle className="text-lg text-primary leading-tight">{project.title}</CardTitle>
                  <div className="flex gap-2">
                    {project.isPrivate ? (
                      <Lock className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Github className="h-4 w-4" />
                        </Button>
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{project.date}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 3} more
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant={project.status === "Completed" ? "default" : "outline"} className="text-xs">
                    {project.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
