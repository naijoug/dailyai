import guide from '../../docs/group-bot.md?raw';
export function GET() {
  const instruction = guide.split('```text\n')[1]?.split('\n```')[0];
  if (!instruction) throw Error('Missing Group Bot prompt');
  return new Response('# Daily AI · X 巡检 v1\n\n' +
    '先读 https://naijoug.github.io/dailyai/bot-context.json （含近期日报、产品 ID 与 resets 摘要）及 https://naijoug.github.io/dailyai/resets.json 。这是构建时的公开快照，核对 before、lastBatch 和 truncated，任务成功边界仍以调度器为准。\n\n' +
    instruction + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
