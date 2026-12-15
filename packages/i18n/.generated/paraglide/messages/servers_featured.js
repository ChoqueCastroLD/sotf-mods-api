/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_FeaturedInputs */

const en_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Featured`)
};

const es_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Destacado`)
};

const de_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hervorgehoben`)
};

const fr_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mis en avant`)
};

const it_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In evidenza`)
};

const nl_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uitgelicht`)
};

const pl_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wyróżniony`)
};

const pt_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Em destaque`)
};

const ru_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Избранный`)
};

const sv_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utvald`)
};

const tr_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öne çıkan`)
};

const zh_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`推荐`)
};

const ja_servers_featured = /** @type {(inputs: Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`注目`)
};

/**
* | output |
* | --- |
* | "Featured" |
*
* @param {Servers_FeaturedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_featured = /** @type {((inputs?: Servers_FeaturedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_FeaturedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_featured(inputs)
	if (locale === "de") return de_servers_featured(inputs)
	if (locale === "fr") return fr_servers_featured(inputs)
	if (locale === "it") return it_servers_featured(inputs)
	if (locale === "nl") return nl_servers_featured(inputs)
	if (locale === "pl") return pl_servers_featured(inputs)
	if (locale === "pt") return pt_servers_featured(inputs)
	if (locale === "ru") return ru_servers_featured(inputs)
	if (locale === "sv") return sv_servers_featured(inputs)
	if (locale === "tr") return tr_servers_featured(inputs)
	if (locale === "zh") return zh_servers_featured(inputs)
	if (locale === "ja") return ja_servers_featured(inputs)
	return en_servers_featured(inputs)
});
