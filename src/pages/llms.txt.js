export function GET({ site }) {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + '/', site);
  return new Response([
    '# Daily AI', '', '> Bilingual AI news, product histories and weekly reports. All times are grouped by Asia/Shanghai.', '',
    '- [Daily archive](' + base + ')',
    '- [Weekly reports](' + base + 'week/)',
    '- [Product catalog](' + base + 'products/)',
    '- [Resets & quota promos](' + base + 'reset/)',
    '- [Public resets JSON](' + base + 'resets.json)',
    '- [RSS](' + base + 'rss.xml)',
    '- [Collection guide](https://github.com/naijoug/dailyai/blob/main/Collect.md)',
    '- [X collection instructions](' + base + 'group-bot.md)',
    '- [Recent public sources and product IDs](' + base + 'bot-context.json)', '',
  ].join('\n'));
}
