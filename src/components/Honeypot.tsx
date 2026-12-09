/** Hidden fields: a honeypot that only bots fill in, plus the page language. */
export function Honeypot({ lang }: { lang: string }) {
  return (
    <>
      <input type="hidden" name="lang" value={lang} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}
