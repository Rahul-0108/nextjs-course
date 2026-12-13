import { signCookie } from "@/lib/auth";
import { connectDB } from "@/lib/connectDB";
import Session from "@/models/sessionModel";
import User from "@/models/userModel";
import { cookies } from "next/headers";
import bcrypt from "bcrypt";

export async function POST(request) {
  await connectDB();
  const cookieStore = await cookies();
  const { email, password } = await request.json();
  try {
    const user = await User.findOne({ email });
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!user || !isPasswordValid) {
      return Response.json(
        { error: "Invalid Credentials!" },
        {
          status: 400,
        }
      );
    }

    const session = await Session.create({ userId: user._id });
    cookieStore.set("sid", signCookie(session.id), {
      httpOnly: true, //  which prevents JavaScript from accessing it (e.g., via document.cookie), helping protect session tokens from XSS‑based theft .
      maxAge: 60 * 60 * 24, // Sets the cookie to expire after 1 day
    });

    return Response.json(
      { name: user.name, email: user.email },
      {
        status: 200,
      }
    );
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return Response.json(
        { error: "Email already exists" },
        {
          status: 409,
        }
      );
    } else {
      return Response.json(
        { error: "Something went wrong" },
        {
          status: 500,
        }
      );
    }
  }
}
