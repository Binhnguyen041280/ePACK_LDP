import { useContext } from "react";
import { LanguageContext } from "@/contexts/LanguageContext";

export default function PrivacyPolicy() {
  const { language } = useContext(LanguageContext);

  return (
    <div className="min-h-screen bg-white py-20 md:py-32">
      <div className="container mx-auto px-4 max-w-4xl">
        {language === "vi" ? (
          <>
            {/* Vietnamese Version */}
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Chính Sách Bảo Mật
            </h1>

            <p className="text-muted-foreground mb-6">
              <strong>Ngày có hiệu lực:</strong> Tháng 12 năm 2025
            </p>

            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Giới Thiệu
                </h2>
                <p>
                  ePACK ("chúng tôi", "của chúng tôi", hoặc "Ứng dụng") tôn trọng quyền riêng tư của bạn và cam kết bảo vệ dữ liệu người dùng. Chính sách Bảo mật này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin thu được thông qua Google OAuth.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Thông Tin Chúng Tôi Thu Thập
                </h2>
                <p>
                  Khi bạn đăng nhập bằng Google OAuth, chúng tôi có thể truy cập các thông tin sau:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Thông tin hồ sơ cơ bản (tên, địa chỉ email)</li>
                  <li>Định danh tài khoản Google (chỉ cho mục đích xác thực)</li>
                </ul>
                <p className="mt-4">
                  Chúng tôi <strong>không</strong> truy cập, lưu trữ hoặc xử lý dữ liệu nhạy cảm của người dùng Google ngoài những gì cần thiết cho xác thực và chức năng ứng dụng cốt lõi.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Cách Chúng Tôi Sử Dụng Thông Tin
                </h2>
                <p>Chúng tôi sử dụng thông tin được thu thập để:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Xác thực người dùng một cách an toàn</li>
                  <li>Cung cấp quyền truy cập vào các tính năng của ePACK</li>
                  <li>Duy trì tính toàn vẹn và bảo mật tài khoản</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Lưu Trữ & Bảo Mật Dữ Liệu
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Dữ liệu người dùng được lưu trữ một cách an toàn</li>
                  <li>
                    Chúng tôi không bán, cho thuê hoặc chia sẻ dữ liệu cá nhân với bên thứ ba
                  </li>
                  <li>Quyền truy cập dữ liệu bị hạn chế chỉ cho các hệ thống được phép</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Tiết Lộ Dịch Vụ Google API
                </h2>
                <p>
                  Việc sử dụng thông tin nhận được từ Google APIs của ePACK tuân thủ <strong>Chính sách Dữ liệu Người dùng Dịch vụ Google API</strong>, bao gồm các yêu cầu <strong>Sử dụng Hạn chế</strong>.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Kiểm Soát Của Người Dùng
                </h2>
                <p>
                  Người dùng có thể thu hồi quyền truy cập tài khoản Google bất cứ lúc nào thông qua cài đặt Tài khoản Google của họ.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Thông Tin Liên Hệ
                </h2>
                <p>
                  Nếu bạn có bất kỳ câu hỏi nào về Chính sách Bảo mật này, vui lòng liên hệ:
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
              Privacy Policy
            </h1>

            <p className="text-muted-foreground mb-6">
              <strong>Effective date:</strong> December 2025
            </p>

            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Introduction
                </h2>
                <p>
                  ePACK ("we", "our", or "the App") respects your privacy and is committed to protecting user data. This Privacy Policy explains how we collect, use, and protect information obtained through Google OAuth.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Information We Collect
                </h2>
                <p>
                  When you sign in using Google OAuth, we may access the following information:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Basic profile information (name, email address)</li>
                  <li>Google account identifier (for authentication purposes only)</li>
                </ul>
                <p className="mt-4">
                  We do <strong>not</strong> access, store, or process sensitive Google user data beyond what is required for authentication and core app functionality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  How We Use Information
                </h2>
                <p>We use the collected information to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Authenticate users securely</li>
                  <li>Provide access to ePACK features</li>
                  <li>Maintain account integrity and security</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Data Storage & Security
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>User data is stored securely</li>
                  <li>
                    We do not sell, rent, or share personal data with third parties
                  </li>
                  <li>Access to data is restricted to authorized systems only</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Google API Services Disclosure
                </h2>
                <p>
                  ePACK's use of information received from Google APIs adheres to the <strong>Google API Services User Data Policy</strong>, including the <strong>Limited Use</strong> requirements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  User Control
                </h2>
                <p>
                  Users can revoke Google account access at any time via their Google Account settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Contact Information
                </h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact:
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
