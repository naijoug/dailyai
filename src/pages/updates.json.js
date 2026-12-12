import { allPosts } from '../lib/posts';
import { allInterviews } from '../lib/interviews';
import { byTime, itemsOf, dayOf } from '../lib/briefing.mjs';

export async function GET() {
  const news = (await allPosts()).flatMap(itemsOf).filter(x => x.productIds.length)
    .map(({id, productIds, time, day, zh, en, eventId, previousId}) =>
      ({id, productIds, time, day, zh, en, eventId, previousId, path: '/day/' + day + '/#' + id}));
  const interviews = (await allInterviews()).filter(iv => iv.data.products.length).map(({id, data}) => ({
    id, eventId: 'interview:' + id, productIds: data.products, time: +data.date, day: dayOf(+data.date),
    [data.lang]: data.title, [data.lang === 'zh' ? 'en' : 'zh']: data.title_tr || data.title,
    path: '/interview/' + id + '/',
  }));
  return Response.json([...news, ...interviews].sort(byTime).reverse());
}
