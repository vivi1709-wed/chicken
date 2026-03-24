import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-medium">Xin chào, tôi là</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
                Nguyễn Văn A
              </h1>
              <h2 className="text-2xl sm:text-3xl font-semibold text-muted-foreground">
                Web Developer & Designer
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty">
              Tôi là một lập trình viên đam mê tạo ra những trải nghiệm web đẹp mắt, 
              hiệu quả và thân thiện với người dùng. Với hơn 5 năm kinh nghiệm trong 
              ngành công nghệ, tôi sẵn sàng giúp bạn hiện thực hóa ý tưởng.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#contact">
                  Liên hệ ngay
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#projects">Xem dự án</Link>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Link 
                href="https://github.com" 
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link 
                href="https://linkedin.com" 
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link 
                href="mailto:contact@example.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full" />
              <div className="absolute inset-4 bg-card rounded-full flex items-center justify-center border border-border">
                <span className="text-7xl font-bold text-primary">VA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
