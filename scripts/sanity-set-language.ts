import { writeClient, SOURCE_LANGUAGE } from "../lib/translate/sanity";

const apply = process.argv.includes("--apply");

async function main() {
  const client = writeClient();
  const ids = await client.fetch<string[]>(`*[_type == "post" && !defined(language)]._id`);
  console.log(`${ids.length} posts without a language field`);
  if (!ids.length) return;
  if (!apply) {
    console.log(ids.join("\n"));
    console.log(`\nDry run. Re-run with --apply to set language = "${SOURCE_LANGUAGE}" on all of them.`);
    return;
  }
  const tx = client.transaction();
  for (const id of ids) tx.patch(id, (p) => p.setIfMissing({ language: SOURCE_LANGUAGE }));
  await tx.commit();
  console.log(`Done: language = "${SOURCE_LANGUAGE}" set on ${ids.length} documents.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
