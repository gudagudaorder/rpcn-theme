// functions/_middleware.js
export async function onRequest(context) {
  const clientIP = context.request.headers.get("CF-Connecting-IP");
  const userAgent = context.request.headers.get("User-Agent");

  const blockedIPs = [
    "117.150.185.83",
    "117.150.164.227",
    "117.150.164.197",
    "117.150.164.57",
    "117.150.164.3"
  ];

  const blockedUAPrefix = "Mozilla/5.0 (Linux; Android 13; V2279A Build/TP1A.220624.014) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7680.178 Mobile Safari/537.36 VivoBrowser/";

  if (blockedIPs.includes(clientIP) || (userAgent && userAgent.startsWith(blockedUAPrefix))) {
    return new Response("你已被阻断", {
      status: 403,
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
    });
  }

  return await context.next();
}
