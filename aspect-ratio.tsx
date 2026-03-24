import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Trần Thị B",
    role: "CEO, Công ty ABC",
    content: "Anh A đã giúp chúng tôi xây dựng website bán hàng chuyên nghiệp. Doanh số tăng 40% sau 3 tháng ra mắt. Rất hài lòng với chất lượng dịch vụ!",
    rating: 5,
  },
  {
    name: "Lê Văn C",
    role: "Founder, Startup XYZ",
    content: "Làm việc với anh A là trải nghiệm tuyệt vời. Code sạch, giao tiếp tốt, và luôn đúng deadline. Chắc chắn sẽ hợp tác lâu dài.",
    rating: 5,
  },
  {
    name: "Phạm Thị D",
    role: "Marketing Manager, Tech Corp",
    content: "Website được thiết kế đẹp, tốc độ load nhanh, và SEO tốt. Team marketing chúng tôi rất ấn tượng với kết quả đạt được.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Khách hàng nói gì
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Những đánh giá chân thực từ khách hàng đã sử dụng dịch vụ của tôi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="h-full">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 text-pretty">
                  {'"'}{testimonial.content}{'"'}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {testimonial.name.split(" ").map(word => word[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
