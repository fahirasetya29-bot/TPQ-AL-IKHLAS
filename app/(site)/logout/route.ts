import { akhiriSesi } from '@/lib/auth';

export async function GET() {
  await akhiriSesi();
  return new Response(null, { status: 303, headers: { Location: '/login' } });
}
