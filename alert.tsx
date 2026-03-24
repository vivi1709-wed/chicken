import { Globe, Smartphone, ShoppingCart, Search, Settings, Headphones } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Globe,
    title: "Thiết kế Website",
    description: "Thiết kế website chuyên nghiệp, responsive, tối ưu SEO cho doanh nghiệp của bạn.",
    price: "Từ 5.000.000đ",
  },
  {
    icon: Smartphone,
    title: "Ứng dụng Web",
    description: "Phát triển ứng dụng web hiện đại với React, Next.js và các công nghệ tiên tiến.",
    price: "Từ 15.000.000đ",
  },
  {
    icon: ShoppingCart,
    title: "Website Thương mại",
    description: "Xây dựng cửa hàng trực tuyến với đầy đủ tính năng thanh toán và quản lý.",
    price: "Từ 20.000.000đ",
  },
  {
    icon: Search,
    title: "Tối ưu SEO",
    description: "Cải thiện thứ hạng tìm kiếm và tăng lưu lượng truy cập tự nhiên.",
    price: "Từ 3.000.000đ/tháng",
  },
  {
    icon: Settings,
    title: "Bảo trì Website",
    description: "Dịch vụ bảo trì, cập nhật và hỗ trợ kỹ thuật cho website của bạn.",
    price: "Từ 2.000.000đ/tháng",
  },
  {
    icon: Headphones,
    title: "Tư vấn Công nghệ",
    description: "Tư vấn giải pháp công nghệ phù hợp với nhu cầu và ngân sách của bạn.",
    price: "Miễn phí",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Dịch vụ của tôi
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Tôi cung cấp đa dạng dịch vụ thiết kế và phát triển web, 
            đáp ứng mọi nhu cầu của khách hàng từ cá nhân đến doanh nghiệp.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="group hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-foreground">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-primary font-semibold">{service.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
