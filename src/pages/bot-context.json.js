import { botContext } from '../lib/bot-context.mjs';
import { allPosts } from '../lib/posts';
import { allProducts } from '../lib/products';
import resetData from '../data/resets.json';
export async function GET() {
  return Response.json(botContext(await allPosts(), await allProducts(), Date.now(), 7, 150, resetData));
}
