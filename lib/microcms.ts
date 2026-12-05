import "server-only";
import { createClient } from "microcms-js-sdk";

export function getMicroCMSClient() {
  const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN?.trim();
  const apiKey = process.env.MICROCMS_API_KEY?.trim();
  if (!serviceDomain || !apiKey) {
    throw new Error("microCMSの環境変数が未設定です。.env.localを確認して再起動してください。");
  }
  if (!/^[a-z0-9-]+$/.test(serviceDomain)) {
    throw new Error("MICROCMS_SERVICE_DOMAINにはURLではなくサービスIDだけを設定してください。");
  }
  return createClient({ serviceDomain, apiKey });
}

export function isLocalPreview() {
  return process.env.PORTFOLIO_LOCAL_PREVIEW === "1"
    && process.env.VERCEL_ENV !== "production"
    && !process.env.MICROCMS_SERVICE_DOMAIN?.trim()
    && !process.env.MICROCMS_API_KEY?.trim();
}
