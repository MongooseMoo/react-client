# fix/server-html-links-new-tab

## Goal
A link to another site in server HTML (Client.Html, e.g. `$player:send_markup`) opens in a new tab.
Before this it replaced the client's own tab, ending the session.

## State
`sanitizeServerHtml`'s afterSanitizeAttributes hook now also sets `target="_blank"` and
`rel="noreferrer"` on `<a>` elements whose href is absolute http(s). Bound-name links (`data-thing`),
`#` links and relative links are unchanged. 23 serverHtml tests and 46 output tests pass, and
`tsc --noEmit` is clean.

## Decisions and why
- Done in the sanitizer hook, not a click handler. DOMPurify strips `target`, so it has to be put
  back after sanitizing. Text URLs already get `target="_blank"` from ansiParser, so both paths now
  behave the same.
- Only absolute http(s) links. Relative links point at the client's own origin (for example
  `/editor`), so they keep their current behaviour.

## Surprises
`$player:send_markup` existed for labelled links, but every HTML `<a>` it sent opened in the
same tab.

## Next step
Merge (merge = deploy). Then the MOO's NLS BARD `@bard show` links can switch to `send_markup`,
with plain URLs as the text fallback.
