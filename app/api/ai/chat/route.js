import { NextResponse } from "next/server";
import { checkRateLimit, validateMessage } from "@/lib/ai/security";
import { handleAIChat, streamAIChat } from "@/lib/ai/agent";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    let ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
    if (ip.length > 45) ip = "127.0.0.1";

    const rateLimitCheck = await checkRateLimit(ip);
    if (!rateLimitCheck.success) {
      return NextResponse.json(
        { success: false, message: rateLimitCheck.message, actions: [] },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON request body.", actions: [] },
        { status: 400 }
      );
    }

    const { message, history = [], stream = true } = body || {};

    const validation = validateMessage(message);
    if (!validation.isValid) {
      return NextResponse.json(
        { success: false, message: validation.error, actions: [] },
        { status: 400 }
      );
    }

    // Backwards-compatible non-streaming JSON mode
    if (!stream) {
      const result = await handleAIChat(validation.sanitizedMessage, history);
      return NextResponse.json(result);
    }

    // True SSE streaming mode
    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        const send = (payload) => {
          try {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
          } catch {
            // Stream already closed by client abort
          }
        };

        try {
          send({ type: "status", text: "Thinking..." });
          await streamAIChat({
            message: validation.sanitizedMessage,
            history,
            signal: request.signal,
            onEvent: send,
          });
        } catch (err) {
          if (!request.signal?.aborted) {
            console.error("AI Stream Error:", err);
            send({
              type: "error",
              message:
                "Unable to complete response right now. Please contact Ibtasam directly via Email or LinkedIn.",
            });
          }
        } finally {
          try {
            controller.close();
          } catch {
            // Already closed
          }
        }
      },
    });

    return new Response(readable, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("AI API Error:", error);
    return NextResponse.json(
      {
        success: false,
        text: "I am currently unavailable. Please reach out to Ibtasam directly via Email or LinkedIn.",
        message:
          "I am currently unavailable. Please reach out to Ibtasam directly via Email or LinkedIn.",
        actions: [{ type: "show_contact_cta" }],
      },
      { status: 500 }
    );
  }
}
