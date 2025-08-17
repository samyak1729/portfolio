import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Github, Linkedin, Youtube, Podcast, FileText } from "lucide-react"

const socialLinks = [
  {
    name: "Email",
    href: "mailto:samyak5jan@gmail.com",
    icon: Mail,
    description: "samyak5jan@gmail.com",
  },
  {
    name: "GitHub",
    href: "https://github.com/samyak1729",
    icon: Github,
    description: "@samyak1729",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/samyak-bharsakle-15ba88292/",
    icon: Linkedin,
    description: "Connect professionally",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/smykx",
    icon: () => (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    description: "@smykx",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@samyak1729",
    icon: Youtube,
    description: "Journey Documentation",
  },
  {
    name: "Medium",
    href: "https://medium.com/@samyakb",
    icon: FileText,
    description: "Technical Articles",
  },
  {
    name: "Podcast",
    href: "https://open.spotify.com/show/5wtzQFaxrjS9gyUtfYVTok?si=de108341d7564c72",
    icon: Podcast,
    description: "Spotify Discussions",
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's collaborate on AI projects or discuss opportunities in artificial intelligence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-primary">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="your.email@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <Input id="subject" placeholder="What's this about?" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea id="message" placeholder="Tell me about your project or idea..." rows={6} />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">
                <Mail className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Social Links */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-primary">Connect With Me</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {socialLinks.map((link, index) => {
                    const IconComponent = link.icon
                    return (
                      <a
                        key={index}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all group"
                      >
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          {typeof IconComponent === "function" ? (
                            <IconComponent />
                          ) : (
                            <IconComponent className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{link.name}</p>
                          <p className="text-sm text-muted-foreground">{link.description}</p>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-primary mb-4">Let's Build Something Amazing</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  I'm always interested in discussing AI projects, research opportunities, and innovative applications
                  of artificial intelligence. Whether you're looking to collaborate or just want to chat about the
                  latest in AI, feel free to reach out!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
