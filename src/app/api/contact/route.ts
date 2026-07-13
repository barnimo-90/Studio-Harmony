import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY || 'mock_key');

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  service: z.string(),
  message: z.string().min(10, "Message must be at least 10 characters long")
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body.debugMode) {
      console.log("================ DEBUG CLICK INTERCEPTOR ================");
      console.log(body.interceptor);
      console.log("=========================================================");
      return NextResponse.json({ success: true });
    }

    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: 'Invalid input', details: result.error.format() }, { status: 400 });
    }

    const { firstName, lastName, email, service, message } = result.data;

    if (!process.env.RESEND_API_KEY) {
      console.log("Mocking email send because RESEND_API_KEY is missing in .env", result.data);
      // Artificial delay to simulate network request
      await new Promise(resolve => setTimeout(resolve, 1000));
      return NextResponse.json({ success: true, message: 'Email mocked successfully' });
    }

    const emailResponse = await resend.emails.send({
      from: 'Studio Harmony <onboarding@resend.dev>',
      to: 'iambarnimo@gmail.com',
      reply_to: email,
      subject: `New Inquiry: ${service} from ${firstName} ${lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Interested In:</strong> ${service}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <br/>
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `
    });

    if (emailResponse.error) {
      return NextResponse.json({ error: emailResponse.error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: emailResponse.data?.id });

  } catch (error) {
    console.error("Contact Form Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
