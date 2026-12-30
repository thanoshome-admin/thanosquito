import type { LangCode } from "../config";
import de from "./de";
import fr from "./fr";
import es from "./es";
import it from "./it";
import pt from "./pt";
import nl from "./nl";
import pl from "./pl";
import el from "./el";
import sv from "./sv";
import no from "./no";
import da from "./da";
import ar from "./ar";

export type TranslationDict = Record<string, string>;

export const SITE_TRANSLATIONS: Record<Exclude<LangCode, "en">, TranslationDict> = {
  de,
  fr,
  es,
  it,
  pt,
  nl,
  pl,
  el,
  sv,
  no,
  da,
  ar,
};
