import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const stkSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?254|0)?7\d{8}$/, "Enter a valid Safaricom number"),
  amount: z.number().int().min(10).max(150000),
  name: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().max(200).optional().default(""),
});

function normalizePhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("254")) return digits;
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  if (digits.startsWith("7") && digits.length === 9) return `254${digits}`;
  return digits;
}

async function fetchDarajaToken(
  key: string,
  secret: string,
  base: string,
): Promise<string> {
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(
    `${base}/oauth/v1/generate/token?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } },
  );
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Daraja token request failed [${res.status}]: ${body}`);
  }
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error("Daraja returned no access token");
  return json.access_token;
}

export const initiateMpesaStkPush = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => stkSchema.parse(data))
  .handler(async ({ data }) => {
    const env = process.env;
    const consumerKey = env.MPESA_CONSUMER_KEY;
    const consumerSecret = env.MPESA_CONSUMER_SECRET;
    const shortcode = env.MPESA_SHORTCODE;
    const passkey = env.MPESA_PASSKEY;
    const callbackUrl = env.MPESA_CALLBACK_URL;
    const environment = (env.MPESA_ENVIRONMENT ?? "sandbox").toLowerCase();

    if (
      !consumerKey ||
      !consumerSecret ||
      !shortcode ||
      !passkey ||
      !callbackUrl
    ) {
      return {
        ok: false as const,
        error:
          "M-Pesa is not configured on this deployment yet. Ask the site owner to set MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE, MPESA_PASSKEY and MPESA_CALLBACK_URL.",
      };
    }

    const base =
      environment === "production"
        ? "https://api.safaricom.co.ke"
        : "https://sandbox.safaricom.co.ke";

    try {
      const token = await fetchDarajaToken(consumerKey, consumerSecret, base);

      const timestamp = new Date()
        .toISOString()
        .replace(/[-:TZ.]/g, "")
        .slice(0, 14);
      const password = Buffer.from(
        `${shortcode}${passkey}${timestamp}`,
      ).toString("base64");
      const phone = normalizePhone(data.phone);

      const stkRes = await fetch(
        `${base}/mpesa/stkpush/v1/processrequest`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            BusinessShortCode: shortcode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: "CustomerPayBillOnline",
            Amount: data.amount,
            PartyA: phone,
            PartyB: shortcode,
            PhoneNumber: phone,
            CallBackURL: callbackUrl,
            AccountReference: "AgriEngSupport",
            TransactionDesc: (data.message || "Buy me a coffee").slice(0, 60),
          }),
        },
      );

      const body = await stkRes.json().catch(() => ({}));
      if (!stkRes.ok) {
        return {
          ok: false as const,
          error: `Daraja error [${stkRes.status}]: ${JSON.stringify(body)}`,
        };
      }
      return {
        ok: true as const,
        checkoutRequestId: (body as { CheckoutRequestID?: string })
          .CheckoutRequestID,
        message:
          "STK push sent — check your phone and enter your M-Pesa PIN to complete the donation.",
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      return { ok: false as const, error: message };
    }
  });
