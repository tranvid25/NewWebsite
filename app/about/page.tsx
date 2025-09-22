import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Globe, Shield, Zap, Heart, Award } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-100 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                TinTức24h
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className="text-gray-700 hover:text-blue-600">
                  Trang chủ
                </Link>
                <Link href="/categories" className="text-gray-700 hover:text-blue-600">
                  Danh mục
                </Link>
                <Link href="/about" className="text-blue-600">
                  Giới thiệu
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="outline">Đăng nhập</Button>
              </Link>
              <Link href="/auth/register">
                <Button>Tham gia</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Về TinTức24h
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nguồn tin tức đáng tin cậy của bạn từ các nhà xuất bản trên toàn thế giới. 
            Chúng tôi cam kết mang đến báo chí chất lượng cao và giúp bạn luôn cập nhật 
            về các sự kiện hiện tại từ khắp nơi trên thế giới.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-6 h-6 mr-2 text-red-500" />
                Sứ mệnh của chúng tôi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Dân chủ hóa việc phân phối tin tức và cung cấp một nền tảng nơi các nhà xuất bản 
                đáng tin cậy có thể chia sẻ câu chuyện của họ với khán giả toàn cầu. Chúng tôi 
                tin vào sức mạnh của thông tin để kết nối mọi người, truyền cảm hứng thay đổi 
                và xây dựng sự hiểu biết qua các nền văn hóa.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="w-6 h-6 mr-2 text-blue-500" />
                Tầm nhìn của chúng tôi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Trở thành nền tảng phân phối tin tức hàng đầu thế giới, nơi báo chí chất lượng 
                phát triển mạnh và độc giả khám phá các quan điểm đa dạng về những vấn đề quan 
                trọng nhất. Chúng tôi hình dung một tương lai nơi tin tức dễ tiếp cận, đáng tin 
                cậy và trao quyền cho việc ra quyết định có thông tin.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Tại sao chọn TinTức24h?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-6 h-6 mr-2 text-green-500" />
                  Nguồn tin đáng tin cậy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Tất cả nội dung đến từ các nhà xuất bản đã được xác minh, duy trì tiêu chuẩn 
                  báo chí cao và tuân thủ các nguyên tắc biên tập của chúng tôi.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="w-6 h-6 mr-2 text-yellow-500" />
                  Cập nhật thời gian thực
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Luôn cập nhật với tin tức nóng và các bản cập nhật khi chúng xảy ra, 
                  được gửi ngay lập tức đến nguồn cấp dữ liệu của bạn.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-6 h-6 mr-2 text-purple-500" />
                  Phạm vi toàn cầu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Truy cập tin tức từ các nhà xuất bản trên toàn thế giới, mang đến cho bạn 
                  các quan điểm đa dạng về các sự kiện toàn cầu.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Tác động của chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-blue-600 mb-2">1M+</div>
                <p className="text-gray-600">Bài viết đã xuất bản</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
                <p className="text-gray-600">Nhà xuất bản đáng tin cậy</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
                <p className="text-gray-600">Quốc gia được bao phủ</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
                <p className="text-gray-600">Bao phủ tin tức</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Đội ngũ của chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-blue-600" />
                </div>
                <CardTitle>Đội ngũ Biên tập</CardTitle>
                <CardDescription>Quản lý nội dung</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Đội ngũ biên tập của chúng tôi đảm bảo tất cả nội dung đáp ứng tiêu chuẩn 
                  cao về độ chính xác và tính liên quan.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Shield className="w-12 h-12 text-green-600" />
                </div>
                <CardTitle>Đội ngũ Công nghệ</CardTitle>
                <CardDescription>Phát triển nền tảng</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Đội ngũ công nghệ của chúng tôi xây dựng và duy trì nền tảng cung cấp 
                  năng lượng cho việc phân phối tin tức liền mạch.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="w-12 h-12 text-purple-600" />
                </div>
                <CardTitle>Đảm bảo chất lượng</CardTitle>
                <CardDescription>Xác minh nội dung</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Đội ngũ QA của chúng tôi xác minh sự thật và đảm bảo tiêu chuẩn chất lượng 
                  cao nhất trên tất cả nội dung.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-blue-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Sẵn sàng bắt đầu?
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Tham gia cộng đồng độc giả và nhà xuất bản của chúng tôi ngay hôm nay.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/auth/register">
              <Button size="lg">
                Trở thành Nhà xuất bản
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" size="lg">
                Duyệt tin tức
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
