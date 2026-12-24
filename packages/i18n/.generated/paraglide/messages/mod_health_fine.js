/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ fine: NonNullable<unknown>, players: NonNullable<unknown> }} Mod_Health_FineInputs */

const en_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Runs fine for ${i?.fine} of ${i?.players} players on`)
};

const es_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Funciona bien para ${i?.fine} de ${i?.players} jugadores en`)
};

const de_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Läuft fehlerfrei bei ${i?.fine} von ${i?.players} Spielern im`)
};

const fr_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Fonctionne bien pour ${i?.fine} joueurs sur ${i?.players} dans`)
};

const it_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Funziona bene per ${i?.fine} giocatori su ${i?.players} su`)
};

const nl_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Werkt goed voor ${i?.fine} van de ${i?.players} spelers op`)
};

const pl_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Działa dobrze u ${i?.fine} z ${i?.players} graczy w`)
};

const pt_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Funciona bem para ${i?.fine} de ${i?.players} jogadores no`)
};

const ru_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Без ошибок у ${i?.fine} из ${i?.players} игроков в`)
};

const sv_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Fungerar bra för ${i?.fine} av ${i?.players} spelare i`)
};

const tr_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.players} oyuncunun ${i?.fine} tanesinde sorunsuz çalışıyor:`)
};

const zh_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.players} 名玩家中有 ${i?.fine} 名运行正常，数据来自`)
};

const ja_mod_health_fine = /** @type {(inputs: Mod_Health_FineInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.players} 人中 ${i?.fine} 人が問題なく動作：`)
};

/**
* | output |
* | --- |
* | "Runs fine for {fine} of {players} players on" |
*
* @param {Mod_Health_FineInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_health_fine = /** @type {((inputs: Mod_Health_FineInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Health_FineInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_health_fine(inputs)
	if (locale === "de") return de_mod_health_fine(inputs)
	if (locale === "fr") return fr_mod_health_fine(inputs)
	if (locale === "it") return it_mod_health_fine(inputs)
	if (locale === "nl") return nl_mod_health_fine(inputs)
	if (locale === "pl") return pl_mod_health_fine(inputs)
	if (locale === "pt") return pt_mod_health_fine(inputs)
	if (locale === "ru") return ru_mod_health_fine(inputs)
	if (locale === "sv") return sv_mod_health_fine(inputs)
	if (locale === "tr") return tr_mod_health_fine(inputs)
	if (locale === "zh") return zh_mod_health_fine(inputs)
	if (locale === "ja") return ja_mod_health_fine(inputs)
	return en_mod_health_fine(inputs)
});
