import { getUserSessionId } from "@/lib/auth";
import Session from "@/models/sessionModel";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();
  const sessionId = await getUserSessionId();
  await Session.findByIdAndDelete(sessionId);
   // this will also delete cookie set in browser
  cookieStore.delete("sid");
  return new Response(null, {
    status: 204,
  });
}
