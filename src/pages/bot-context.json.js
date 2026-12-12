import { botContext } from '../lib/bot-context.mjs';
import { allPosts } from '../lib/posts';
import { allProducts } from '../lib/products';
export async function GET() {
  return Response.json(botContext(await allPosts(), await allProducts()));
}
