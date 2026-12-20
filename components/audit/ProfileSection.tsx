import type { SiteProfile } from "@/lib/audit/profile";

/**
 * Four facts about the site itself, each with the record it came from, so a client can
 * see that nothing here is a guess.
 */
export default function ProfileSection({ profile }: { profile?: SiteProfile }) {
  if (!profile?.items.length) return null;
  return (
    <div className="rounded-[2rem] border border-white/10 bg-night-900/60 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-white">الموقع نفسه</h3>
      <p className="mt-1 text-sm text-night-200">
        لغة الموقع، والنظام اللي شغال عليه، ومين مستضيفه ومين مسجّل الدومين. كل سطر مكتوب جنبه من فين جبناه، واللي مقدرناش نتأكد منه بنقوله.
      </p>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {profile.items.map((item) => (
          <div key={item.key} className="rounded-2xl border border-white/8 bg-night-950/40 p-4">
            <dt className="text-[11px] font-semibold text-night-300">{item.label}</dt>
            <dd className="mt-1">
              <div className={`text-base font-bold ${item.confirmed ? "text-white" : "text-amber-200"}`}>{item.value}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-night-200">{item.evidence.replace(/\.\s*$/, "")}</p>
            </dd>
          </div>
        ))}
      </dl>
      {profile.items.some((item) => !item.confirmed) ? (
        <p className="mt-4 text-[12px] text-night-300">
          السطور اللي جنبها «مش ظاهر» معناها إن السجل الرسمي مردّش، ومش معناها إن المعلومة مش موجودة. بنسيبها فاضية بدل ما نخمّن.
        </p>
      ) : null}
    </div>
  );
}
