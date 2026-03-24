import { Code2, Palette, Rocket, Users } from "lucide-react"

const stats = [
  { label: "Năm kinh nghiệm", value: "5+" },
  { label: "Dự án hoàn thành", value: "50+" },
  { label: "Khách hàng hài lòng", value: "40+" },
  { label: "Công nghệ thành thạo", value: "15+" },
]

const skills = [
  { icon: Code2, title: "Phát triển Web", description: "React, Next.js, TypeScript, Node.js" },
  { icon: Palette, title: "Thiết kế UI/UX", description: "Figma, Adobe XD, Tailwind CSS" },
  { icon: Rocket, title: "Tối ưu hiệu suất", description: "SEO, Core Web Vitals, Performance" },
  { icon: Users, title: "Làm việc nhóm", description: "Agile, Git, Communication" },
]

export function About() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Giới thiệu về tôi
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Với đam mê công nghệ và thiết kế, tôi luôn nỗ lực mang đến những giải pháp 
            sáng tạo và hiệu quả cho khách hàng.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <skill.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{skill.title}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
