/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_TitleInputs */

const en_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers`)
};

const es_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores`)
};

const de_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const fr_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs`)
};

const it_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const nl_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers`)
};

const pl_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery`)
};

const pt_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores`)
};

const ru_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы`)
};

const sv_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar`)
};

const tr_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucular`)
};

const zh_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器`)
};

const ja_servers_title = /** @type {(inputs: Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバー`)
};

/**
* | output |
* | --- |
* | "Servers" |
*
* @param {Servers_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_title = /** @type {((inputs?: Servers_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_title(inputs)
	if (locale === "de") return de_servers_title(inputs)
	if (locale === "fr") return fr_servers_title(inputs)
	if (locale === "it") return it_servers_title(inputs)
	if (locale === "nl") return nl_servers_title(inputs)
	if (locale === "pl") return pl_servers_title(inputs)
	if (locale === "pt") return pt_servers_title(inputs)
	if (locale === "ru") return ru_servers_title(inputs)
	if (locale === "sv") return sv_servers_title(inputs)
	if (locale === "tr") return tr_servers_title(inputs)
	if (locale === "zh") return zh_servers_title(inputs)
	if (locale === "ja") return ja_servers_title(inputs)
	return en_servers_title(inputs)
});
