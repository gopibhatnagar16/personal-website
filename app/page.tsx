import { listContent } from "@/lib/content";
import { CONFIG } from "@/lib/config";
import { LandingClient } from "@/components/landing/LandingClient";

export default async function Home() {
  const [workEntries, writingEntries] = await Promise.all([
    listContent("work"),
    listContent("writing"),
  ]);

  // an entry can be listed under the other heading (listIn) without moving its URL
  const work = [
    ...workEntries
      .filter((w) => w.listIn === "work")
      .map((w) => ({ slug: w.slug, title: w.title, year: w.year, thumb: w.thumb, preview: w.preview })),
    ...CONFIG.unlinkedWork,
    ...CONFIG.upcomingWork.map((w) => ({ title: w.title, upcoming: true, thumb: w.thumb, preview: w.preview })),
  ];
  const writing = [...workEntries, ...writingEntries]
    .filter((a) => a.listIn === "writing")
    .sort((a, b) => b.year.localeCompare(a.year))
    .map((a) => ({
      href: `/${a.kind}/${a.slug}`,
      title: a.title,
      year: a.year,
      readTime: a.readTime,
      thumb: a.thumb,
      preview: a.preview,
      previewVideo: a.previewVideo,
    }));

  return <LandingClient work={work} writing={writing} />;
}
