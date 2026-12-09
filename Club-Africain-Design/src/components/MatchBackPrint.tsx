import { CREST_PATHS } from "../data/crestPaths";
import { layoutMatchLetters, layoutMatchNumbers, MATCH_BACK, normalizeMatchName, type RearEdition } from "../lib/matchBackMath";
import { StilMark, WifakBankMark } from "./PartnerMarks";

const DEFAULT_NUMBER_INK = "#171819";
const foilStar = "M0 -2.2L0.68 -0.72L2.3 -0.53L1.1 0.58L1.41 2.18L0 1.36L-1.41 2.18L-1.1 0.58L-2.3 -0.53L-0.68 -0.72Z";

function LetterPaths({ letters }: { letters: ReturnType<typeof layoutMatchLetters> }) {
  return (
    <>
      {letters.map(({ d, x, y, angle, sx, sy, advance }, i) =>
        d ? (
          <path
            key={i}
            d={d}
            transform={`translate(${x} ${y}) rotate(${angle}) scale(${sx} ${-sy}) translate(${-advance / 2} 0)`}
          />
        ) : null
      )}
    </>
  );
}

function DigitSignature({
  x,
  ink,
  bodyFill,
  starFill,
}: {
  x: number;
  ink: string;
  bodyFill: string;
  starFill: string;
}) {
  return (
    <g transform={`translate(${x} 0)`} aria-hidden="true">
      <path d={foilStar} transform="translate(0 152)" fill={starFill} />
      <g transform="translate(-17 140.4) scale(0.047)">
        <path d={CREST_PATHS.monogramAWhite} fill={bodyFill} />
        <path d={CREST_PATHS.monogramAOutline} fill={ink} />
        <path d={CREST_PATHS.monogramCWhite} fill={bodyFill} />
        <path d={CREST_PATHS.monogramCOutline} fill={ink} />
        <path d={CREST_PATHS.monogramALegWhite} fill={bodyFill} />
        <path d={CREST_PATHS.monogramALegOutline} fill={ink} />
      </g>
    </g>
  );
}

export function MatchBackPrint({
  edition,
  motto,
  mottoInk,
  namesetInk = DEFAULT_NUMBER_INK,
  monogramInk,
  monogramBodyFill,
  monogramStarFill,
  monochromeShopSponsor = false,
  showBackMarks,
  showStil,
  showNameset,
  name,
  number,
}: {
  edition: RearEdition;
  motto: string;
  mottoInk: string;
  namesetInk?: string;
  monogramInk: string;
  monogramBodyFill?: string;
  monogramStarFill?: string;
  monochromeShopSponsor?: boolean;
  showBackMarks: boolean;
  showStil: boolean;
  showNameset: boolean;
  name: string;
  number: string;
}) {
  const normalizedName = normalizeMatchName(name);
  const showMatchPrint = edition === "match" && showNameset;
  const numbers = showMatchPrint ? layoutMatchNumbers(number) : [];
  const bodyFill = monogramBodyFill ?? namesetInk;
  const starFill = monogramStarFill ?? (namesetInk === DEFAULT_NUMBER_INK ? "#EEEDE8" : monogramInk);

  return (
    <g data-rear-edition={edition}>
      {showBackMarks && (
        <g aria-label={motto} fill={mottoInk}>
          <LetterPaths
            letters={layoutMatchLetters(motto, {
              baseline: MATCH_BACK.mottoY,
              capHeight: 8,
              maxWidth: MATCH_BACK.mottoWidth,
              tracking: 12,
            })}
          />
        </g>
      )}
      {edition === "shop" && showBackMarks && (
        <g aria-label="Shop back sponsors">
          <WifakBankMark
            x={224}
            y={MATCH_BACK.shopSponsorY}
            width={154}
            monochromeWhite={monochromeShopSponsor}
          />
          {showStil && (
            <StilMark
              x={264}
              y={MATCH_BACK.shopStilY}
              width={72}
              monochromeWhite={monochromeShopSponsor}
            />
          )}
        </g>
      )}
      {showMatchPrint && normalizedName && (
        <g fill={namesetInk} aria-label={normalizedName} data-match-name={normalizedName}>
          <LetterPaths
            letters={layoutMatchLetters(normalizedName, {
              baseline: MATCH_BACK.nameBaseline,
              capHeight: MATCH_BACK.nameCapHeight,
              maxWidth: MATCH_BACK.nameWidth,
              tracking: 27,
            })}
          />
        </g>
      )}
      {numbers.length > 0 && (
        <g
          aria-label={numbers.map((glyph) => glyph.digit).join("")}
          fill={namesetInk}
          data-match-number={numbers.map((glyph) => glyph.digit).join("")}
        >
          {numbers.map(({ digit, d, x, y, sx, sy, foot }, i) => (
            <g key={`${i}-${digit}`} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
              <path d={d} fillRule="evenodd" />
              <DigitSignature x={foot} ink={monogramInk} bodyFill={bodyFill} starFill={starFill} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}
