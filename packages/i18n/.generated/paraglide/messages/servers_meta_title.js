/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Meta_TitleInputs */

const en_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest servers with mods`)
};

const es_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores de Sons of the Forest con mods`)
};

const de_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server für Sons of the Forest mit Mods`)
};

const fr_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs Sons of the Forest avec mods`)
};

const it_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server di Sons of the Forest con mod`)
};

const nl_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest-servers met mods`)
};

const pl_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery Sons of the Forest z modami`)
};

const pt_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores de Sons of the Forest com mods`)
};

const ru_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы Sons of the Forest с модами`)
};

const sv_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest-servrar med moddar`)
};

const tr_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modlu Sons of the Forest sunucuları`)
};

const zh_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`带模组的 Sons of the Forest 服务器`)
};

const ja_servers_meta_title = /** @type {(inputs: Servers_Meta_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod 入りの Sons of the Forest サーバー`)
};

/**
* | output |
* | --- |
* | "Sons of the Forest servers with mods" |
*
* @param {Servers_Meta_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_meta_title = /** @type {((inputs?: Servers_Meta_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Meta_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_meta_title(inputs)
	if (locale === "de") return de_servers_meta_title(inputs)
	if (locale === "fr") return fr_servers_meta_title(inputs)
	if (locale === "it") return it_servers_meta_title(inputs)
	if (locale === "nl") return nl_servers_meta_title(inputs)
	if (locale === "pl") return pl_servers_meta_title(inputs)
	if (locale === "pt") return pt_servers_meta_title(inputs)
	if (locale === "ru") return ru_servers_meta_title(inputs)
	if (locale === "sv") return sv_servers_meta_title(inputs)
	if (locale === "tr") return tr_servers_meta_title(inputs)
	if (locale === "zh") return zh_servers_meta_title(inputs)
	if (locale === "ja") return ja_servers_meta_title(inputs)
	return en_servers_meta_title(inputs)
});
