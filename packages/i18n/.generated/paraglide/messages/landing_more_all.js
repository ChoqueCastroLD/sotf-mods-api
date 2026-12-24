/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Landing_More_AllInputs */

const en_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`See all`)
};

const es_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ver todo`)
};

const de_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle ansehen`)
};

const fr_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tout voir`)
};

const it_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vedi tutto`)
};

const nl_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alles bekijken`)
};

const pl_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zobacz wszystkie`)
};

const pt_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ver tudo`)
};

const ru_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все`)
};

const sv_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa alla`)
};

const tr_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tümünü gör`)
};

const zh_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`查看全部`)
};

const ja_landing_more_all = /** @type {(inputs: Landing_More_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すべて見る`)
};

/**
* | output |
* | --- |
* | "See all" |
*
* @param {Landing_More_AllInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const landing_more_all = /** @type {((inputs?: Landing_More_AllInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Landing_More_AllInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_landing_more_all(inputs)
	if (locale === "de") return de_landing_more_all(inputs)
	if (locale === "fr") return fr_landing_more_all(inputs)
	if (locale === "it") return it_landing_more_all(inputs)
	if (locale === "nl") return nl_landing_more_all(inputs)
	if (locale === "pl") return pl_landing_more_all(inputs)
	if (locale === "pt") return pt_landing_more_all(inputs)
	if (locale === "ru") return ru_landing_more_all(inputs)
	if (locale === "sv") return sv_landing_more_all(inputs)
	if (locale === "tr") return tr_landing_more_all(inputs)
	if (locale === "zh") return zh_landing_more_all(inputs)
	if (locale === "ja") return ja_landing_more_all(inputs)
	return en_landing_more_all(inputs)
});
