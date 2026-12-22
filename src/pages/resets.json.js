import data from '../data/resets.json';

export function GET() {
  const latestAt = data.events.length ? data.events[data.events.length - 1].at : null;
  return Response.json({
    schemaVersion: 1,
    latestAt,
    platforms: data.platforms,
    events: data.events,
    sites: data.sites,
  });
}
