import { useCallback, useState } from "react";
import { TranslateIcon } from "@sanity/icons/Translate";
import { Badge, Box, Button, Card, Checkbox, Flex, Spinner, Stack, Text } from "@sanity/ui";
import { useClient, type DocumentActionComponent, type DocumentActionProps } from "sanity";
import { apiVersion } from "../env";
import { TRANSLATION_LOCALES as LOCALES, isArabicPost, publishedId, requestTranslation } from "../lib/translateRequest";

type Status =
  | { state: "idle" }
  | { state: "running" }
  | { state: "done"; documentId: string; slug: string; created: boolean }
  | { state: "error"; message: string };

export const TranslateAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const client = useClient({ apiVersion });
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(() => new Set(LOCALES.map((l) => l.id)));
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [running, setRunning] = useState(false);

  const doc = (props.draft ?? props.published) as { language?: string } | null;
  const isSource = isArabicPost(doc);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const run = useCallback(async () => {
    setRunning(true);
    for (const locale of LOCALES.map((l) => l.id).filter((id) => selected.has(id))) {
      setStatus((s) => ({ ...s, [locale]: { state: "running" } }));
      try {
        const data = await requestTranslation(client, props.id, locale);
        setStatus((s) => ({ ...s, [locale]: { state: "done", documentId: data.documentId, slug: data.slug, created: data.created } }));
      } catch (error) {
        setStatus((s) => ({ ...s, [locale]: { state: "error", message: error instanceof Error ? error.message : String(error) } }));
      }
    }
    setRunning(false);
  }, [client, props.id, selected]);

  if (props.type !== "post" || !isSource) return null;

  return {
    label: "ترجم المقال",
    icon: TranslateIcon,
    disabled: !props.published,
    onHandle: () => setOpen(true),
    dialog: open && {
      type: "dialog",
      header: "ترجمة المقال",
      onClose: () => !running && setOpen(false),
      content: (
        <Box padding={4} dir="rtl">
          <Stack gap={4}>
            <Text size={1} muted>
              الترجمة بتتنشر على الموقع على طول لكل لغة. لو المقال مترجم قبل كده، الترجمة الجديدة بتحل محل القديمة والرابط بيفضل زي ما هو. لازم المقال العربي يكون منشور الأول.
            </Text>
            <Stack gap={2}>
              {LOCALES.map((l) => {
                const s = status[l.id] ?? { state: "idle" };
                return (
                  <Card key={l.id} padding={3} radius={2} border>
                    <Flex align="center" gap={3}>
                      <Checkbox id={`tr-${l.id}`} checked={selected.has(l.id)} disabled={running} onChange={() => toggle(l.id)} />
                      <Box flex={1}>
                        <Text as="label" htmlFor={`tr-${l.id}`} weight="semibold">
                          {l.title} <span style={{ opacity: 0.6 }}>({l.id})</span>
                        </Text>
                      </Box>
                      {s.state === "running" ? <Spinner muted /> : null}
                      {s.state === "done" ? (
                        <a href={`/studio/intent/edit/id=${encodeURIComponent(publishedId(s.documentId))};type=post`} target="_blank" rel="noreferrer">
                          <Badge tone="positive">{s.created ? "اتنشرت" : "اتحدثت"} · {s.slug}</Badge>
                        </a>
                      ) : null}
                      {s.state === "error" ? <Badge tone="critical">{s.message.slice(0, 80)}</Badge> : null}
                    </Flex>
                  </Card>
                );
              })}
            </Stack>
            <Flex gap={2} justify="flex-end">
              <Button mode="ghost" text="إغلاق" disabled={running} onClick={() => setOpen(false)} />
              <Button
                tone="primary"
                icon={TranslateIcon}
                text={running ? "جاري الترجمة…" : `ترجم (${selected.size})`}
                disabled={running || selected.size === 0}
                onClick={run}
              />
            </Flex>
          </Stack>
        </Box>
      ),
    },
  };
};
