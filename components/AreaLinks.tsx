import Link from "next/link";
import { areaPath, areasInRegions, REGIONS } from "@/content/areas";
import type { RegionKey } from "@/content/areas/types";

type CityLink = { name: string; href: string };

type Props = {
  place: string;
  regions: RegionKey[];
  cities?: CityLink[];
};

export default function AreaLinks({ place, regions, cities = [] }: Props) {
  const groups = regions
    .map((r) => ({ key: r, label: REGIONS[r].label, areas: areasInRegions(r) }))
    .filter((g) => g.areas.length > 0);

  return (
    <section dir="rtl" className="bg-[#f5f7f5] text-slate-900 py-16 md:py-24 border-t border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-emerald-100 text-emerald-800 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            نخدم كل المناطق
          </span>
          <h2 className="text-2xl md:text-4xl font-black leading-tight mb-4">
            شركة تصميم مواقع الكترونية في مناطق {place}
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            لكل منطقة طبيعة عملاء وأنشطة مختلفة، لذلك أعددنا صفحة لكل منطقة توضح كيف نصمم موقعاً يناسب السوق فيها ويظهر في بحث جوجل المحلي.
          </p>
        </div>

        {cities.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {cities.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="bg-slate-900 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-2xl transition-colors"
              >
                تصميم مواقع في {c.name}
              </Link>
            ))}
          </div>
        )}

        <div className="space-y-10">
          {groups.map((g) => (
            <div key={g.key}>
              {groups.length > 1 && (
                <h3 className="text-xl md:text-2xl font-black mb-5 text-slate-800">{g.label}</h3>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {g.areas.map((a) => (
                  <Link
                    key={a.slug}
                    href={areaPath(a)}
                    title={`شركة تصميم مواقع الكترونية في ${a.name}`}
                    className="group bg-white border border-emerald-100 hover:border-emerald-400 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
                  >
                    <span className="block font-black text-lg text-slate-900 group-hover:text-emerald-700 mb-1">
                      تصميم مواقع في {a.name}
                    </span>
                    <span className="block text-sm text-slate-500 leading-relaxed">
                      {a.landmarks.slice(0, 2).join(" · ")}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
