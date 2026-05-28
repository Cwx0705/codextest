import "./globals.css";

export const metadata = {
  title: "宠物洗护到店预约",
  description: "宠物洗护单页，展示洗澡、美容、SPA、套餐、流程和预约表单。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
