/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Mod_MissingInputs */

const en_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Not on SOTF Mods`)
};

const es_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No está en SOTF Mods`)
};

const de_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht auf SOTF Mods`)
};

const fr_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Absent de SOTF Mods`)
};

const it_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non presente su SOTF Mods`)
};

const nl_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet op SOTF Mods`)
};

const pl_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Brak w SOTF Mods`)
};

const pt_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não está no SOTF Mods`)
};

const ru_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет на SOTF Mods`)
};

const sv_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Finns inte på SOTF Mods`)
};

const tr_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SOTF Mods’ta yok`)
};

const zh_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`不在 SOTF Mods 上`)
};

const ja_servers_mod_missing = /** @type {(inputs: Servers_Mod_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SOTF Mods にありません`)
};

/**
* | output |
* | --- |
* | "Not on SOTF Mods" |
*
* @param {Servers_Mod_MissingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_mod_missing = /** @type {((inputs?: Servers_Mod_MissingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Mod_MissingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_mod_missing(inputs)
	if (locale === "de") return de_servers_mod_missing(inputs)
	if (locale === "fr") return fr_servers_mod_missing(inputs)
	if (locale === "it") return it_servers_mod_missing(inputs)
	if (locale === "nl") return nl_servers_mod_missing(inputs)
	if (locale === "pl") return pl_servers_mod_missing(inputs)
	if (locale === "pt") return pt_servers_mod_missing(inputs)
	if (locale === "ru") return ru_servers_mod_missing(inputs)
	if (locale === "sv") return sv_servers_mod_missing(inputs)
	if (locale === "tr") return tr_servers_mod_missing(inputs)
	if (locale === "zh") return zh_servers_mod_missing(inputs)
	if (locale === "ja") return ja_servers_mod_missing(inputs)
	return en_servers_mod_missing(inputs)
});
