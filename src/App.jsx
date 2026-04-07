import { Button } from "./components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card"
import { Input } from "./components/ui/input"
import { Rocket, Zap, Palette, Smartphone, Mail, X, Link2, FolderGit } from "lucide-react"

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Rocket className="h-6 w-6" />
            <span>TestApp</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="text-sm font-medium hover:underline">Features</a>
            <a href="#newsletter" className="text-sm font-medium hover:underline">Newsletter</a>
            <Button size="sm">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Build Something{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Amazing
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            A modern landing page built with shadcn/ui design system. Clean, accessible, and beautiful.
            Ship faster with better components.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button size="lg" className="gap-2">
              <Rocket className="h-5 w-5" />
              Get Started
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Features</h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to build modern web applications
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Zap className="h-10 w-10 text-yellow-500" />
              <CardTitle>Lightning Fast</CardTitle>
              <CardDescription>
                Optimized performance with minimal load times and smooth interactions.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Palette className="h-10 w-10 text-pink-500" />
              <CardTitle>Beautiful Design</CardTitle>
              <CardDescription>
                Clean, modern aesthetics with consistent design tokens and theming.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Smartphone className="h-10 w-10 text-green-500" />
              <CardTitle>Fully Responsive</CardTitle>
              <CardDescription>
                Looks perfect on every device, from mobile phones to large desktops.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="container mx-auto px-4 py-24">
        <Card className="mx-auto max-w-2xl">
          <CardHeader className="text-center">
            <Mail className="mx-auto h-12 w-12 text-muted-foreground" />
            <CardTitle className="text-2xl">Stay Updated</CardTitle>
            <CardDescription>
              Subscribe to our newsletter for the latest updates and features.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <p className="text-sm text-muted-foreground">
              © 2026 TestApp. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <FolderGit className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Link2 className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
