import type { NextConfig } from "next";

// الصورة المرفقة بالتمرين أكبر من الحد المعتاد للنموذج (1 ميجابايت)
const config: NextConfig = { experimental: { serverActions: { bodySizeLimit: "4mb" } } };
export default config;
