import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";

export default function TermsOfService() {
  const { language } = useContext(LanguageContext);

  return (
    <div className="min-h-screen bg-white py-20 md:py-32">
      <div className="container mx-auto px-4 max-w-4xl">
        {language === "vi" ? (
          <>
            {/* Vietnamese Version */}
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Điều Khoản Dịch Vụ
            </h1>

            <p className="text-muted-foreground mb-6">
              <strong>Ngày có hiệu lực:</strong> Tháng 12 năm 2025
            </p>

            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Chào Mừng Đến ePACK
                </h2>
                <p>
                  Bằng cách truy cập hoặc sử dụng ứng dụng của chúng tôi, bạn đồng ý với các điều khoản sau.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Mô Tả Dịch Vụ
                </h2>
                <p>
                  ePACK là một ứng dụng dựa trên web cung cấp các công cụ để hỗ trợ người dùng với công việc đóng gói đơn hàng, ước tính chi phí và các quy trình liên quan. Google Sign-In được sử dụng chỉ để xác thực người dùng.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Trách Nhiệm Của Người Dùng
                </h2>
                <p>Người dùng đồng ý:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Sử dụng dịch vụ tuân thủ các luật pháp hiện hành</li>
                  <li>Không lạm dụng hoặc cố gắng làm gián đoạn dịch vụ</li>
                  <li>Cung cấp thông tin tài khoản chính xác</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Xác Thực
                </h2>
                <p>
                  Chúng tôi sử dụng Google OAuth để xác thực người dùng. Bằng cách đăng nhập, bạn cho phép ePACK truy cập thông tin tài khoản Google cơ bản chỉ cho mục đích đăng nhập.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Dữ Liệu & Bảo Mật
                </h2>
                <p>
                  Việc sử dụng dịch vụ của bạn cũng được điều chỉnh bởi Chính sách Bảo mật của chúng tôi.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Tính Khả Dụng Của Dịch Vụ
                </h2>
                <p>
                  Chúng tôi cố gắng giữ dịch vụ luôn hoạt động nhưng không đảm bảo truy cập không bị gián đoạn.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Giới Hạn Trách Nhiệm
                </h2>
                <p>
                  ePACK được cung cấp "như là" mà không có bất kỳ bảo hành nào. Chúng tôi không chịu trách nhiệm về các thiệt hại do sử dụng dịch vụ.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Thay Đổi Điều Khoản
                </h2>
                <p>
                  Chúng tôi có thể cập nhật các Điều khoản này theo thời gian. Việc tiếp tục sử dụng dịch vụ có nghĩa là chấp nhận bất kỳ thay đổi nào.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Liên Hệ
                </h2>
                <p>
                  Nếu bạn có bất kỳ câu hỏi nào về các Điều khoản này, vui lòng liên hệ:
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:binhnguyen041280@gmail.com"
                    className="text-primary hover:underline"
                  >
                    binhnguyen041280@gmail.com
                  </a>
                </p>
              </section>
            </div>
          </>
        ) : (
          <>
            {/* English Version */}
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Terms of Service
            </h1>

            <p className="text-muted-foreground mb-6">
              <strong>Effective date:</strong> December 2025
            </p>

            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Welcome
                </h2>
                <p>
                  Welcome to ePACK. By accessing or using our application, you agree to the following terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Description of Service
                </h2>
                <p>
                  ePACK is a web-based application that provides tools to assist users with order packing, cost estimation, and related workflows. Google Sign-In is used solely for user authentication.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  User Responsibilities
                </h2>
                <p>Users agree to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Use the service in compliance with applicable laws</li>
                  <li>Not misuse, abuse, or attempt to disrupt the service</li>
                  <li>Provide accurate account information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Authentication
                </h2>
                <p>
                  We use Google OAuth to authenticate users. By signing in, you authorize ePACK to access basic Google account information for login purposes only.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Data & Privacy
                </h2>
                <p>
                  Your use of the service is also governed by our Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Service Availability
                </h2>
                <p>
                  We strive to keep the service available but do not guarantee uninterrupted access.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Limitation of Liability
                </h2>
                <p>
                  ePACK is provided "as is" without warranties of any kind. We are not liable for damages resulting from the use of the service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Changes to Terms
                </h2>
                <p>
                  We may update these Terms from time to time. Continued use of the service constitutes acceptance of any changes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Contact
                </h2>
                <p>
                  For questions regarding these Terms, please contact:
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:binhnguyen041280@gmail.com"
                    className="text-primary hover:underline"
                  >
                    binhnguyen041280@gmail.com
                  </a>
                </p>
              </section>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
