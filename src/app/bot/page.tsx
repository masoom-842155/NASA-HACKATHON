import { redirect } from 'next/navigation';

export default function BotPage() {
  // Redirect to home page since AI bot is now available globally via the draggable floating bot
  redirect('/');
}
