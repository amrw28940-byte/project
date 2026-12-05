// يطبع JSON-LD بأمان: يهرّب "<" علشان أي محتوى جاي من Sanity ميقدرش يقفل وسم <script>.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
