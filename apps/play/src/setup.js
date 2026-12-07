import DOMAIN from "../../../packages/rules/domain.js";

/* What the rest of the page reads from the rules engine. */
export const uniqRefs = DOMAIN.uniqRefs;
/* A weapon's badge: the builder's own short word for the row (WB, LAN,
   TORP, BAYS ... DOMAIN.armAbbr, the chips of Your fleet) on the card's
   colour for how it resolves (DOMAIN.wepClass). The badge used to be the
   printed card's single letter, and a player met WB in the builder and G
   here, Bays there and O here (report 7.12.2026). */
export const wepClass = name => [DOMAIN.armAbbr(name), DOMAIN.wepClass(name)[1]];
