import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate AI Engineer with expertise in building intelligent systems and agentic platforms
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">Current Role</h3>
                <p className="text-muted-foreground mb-4">
                  AI Engineer at Anix AI, where I built mystory - an agent-first publishing platform that automated
                  editorial workload, saving 70% time. I specialize in agentic system designs and human-in-the-loop
                  feedback systems.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Agent Systems</Badge>
                  <Badge variant="secondary">RAG Applications</Badge>
                  <Badge variant="secondary">ML Engineering</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">Education</h3>
                <div className="space-y-2">
                  <p className="font-medium">B.Tech in Information Technology</p>
                  <p className="text-muted-foreground">Government College of Engineering, Amravati</p>
                  <p className="text-muted-foreground">CGPA: 8.24 (2022 – Present)</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">Content Creation</h3>
                <p className="text-muted-foreground mb-4">
                  I share my journey and insights through various platforms, documenting my experiences in AI and
                  technology.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">Medium</Badge>
                    <span className="text-sm text-muted-foreground">Technical articles and insights</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">YouTube</Badge>
                    <span className="text-sm text-muted-foreground">Journey documentation & tutorials</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">Podcast</Badge>
                    <span className="text-sm text-muted-foreground">Spotify discussions on AI</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">Leadership</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">AI Lead, Google Developer Student Club</p>
                    <p className="text-sm text-muted-foreground">Leading AI initiatives and workshops</p>
                  </div>
                  <div>
                    <p className="font-medium">Core Team Member, ITSA</p>
                    <p className="text-sm text-muted-foreground">Information Technology Students Association</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
