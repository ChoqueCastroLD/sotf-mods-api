/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_WebsiteInputs */

const en_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Website`)
};

const es_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sitio web`)
};

const de_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Website`)
};

const fr_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Site web`)
};

const it_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sito web`)
};

const nl_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Website`)
};

const pl_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Strona internetowa`)
};

const pt_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Site`)
};

const ru_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сайт`)
};

const sv_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Webbplats`)
};

const tr_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Web sitesi`)
};

const zh_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`网站`)
};

const ja_servers_website = /** @type {(inputs: Servers_WebsiteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ウェブサイト`)
};

/**
* | output |
* | --- |
* | "Website" |
*
* @param {Servers_WebsiteInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_website = /** @type {((inputs?: Servers_WebsiteInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_WebsiteInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_website(inputs)
	if (locale === "de") return de_servers_website(inputs)
	if (locale === "fr") return fr_servers_website(inputs)
	if (locale === "it") return it_servers_website(inputs)
	if (locale === "nl") return nl_servers_website(inputs)
	if (locale === "pl") return pl_servers_website(inputs)
	if (locale === "pt") return pt_servers_website(inputs)
	if (locale === "ru") return ru_servers_website(inputs)
	if (locale === "sv") return sv_servers_website(inputs)
	if (locale === "tr") return tr_servers_website(inputs)
	if (locale === "zh") return zh_servers_website(inputs)
	if (locale === "ja") return ja_servers_website(inputs)
	return en_servers_website(inputs)
});
