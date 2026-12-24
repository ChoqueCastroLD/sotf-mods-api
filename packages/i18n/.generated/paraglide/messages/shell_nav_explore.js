/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Nav_ExploreInputs */

const en_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Explore`)
};

const es_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Explorar`)
};

const de_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entdecken`)
};

const fr_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Explorer`)
};

const it_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Esplora`)
};

const nl_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ontdekken`)
};

const pl_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Odkrywaj`)
};

const pt_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Explorar`)
};

const ru_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обзор`)
};

const sv_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utforska`)
};

const tr_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Keşfet`)
};

const zh_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`浏览`)
};

const ja_shell_nav_explore = /** @type {(inputs: Shell_Nav_ExploreInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`探す`)
};

/**
* | output |
* | --- |
* | "Explore" |
*
* @param {Shell_Nav_ExploreInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_nav_explore = /** @type {((inputs?: Shell_Nav_ExploreInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Nav_ExploreInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_nav_explore(inputs)
	if (locale === "de") return de_shell_nav_explore(inputs)
	if (locale === "fr") return fr_shell_nav_explore(inputs)
	if (locale === "it") return it_shell_nav_explore(inputs)
	if (locale === "nl") return nl_shell_nav_explore(inputs)
	if (locale === "pl") return pl_shell_nav_explore(inputs)
	if (locale === "pt") return pt_shell_nav_explore(inputs)
	if (locale === "ru") return ru_shell_nav_explore(inputs)
	if (locale === "sv") return sv_shell_nav_explore(inputs)
	if (locale === "tr") return tr_shell_nav_explore(inputs)
	if (locale === "zh") return zh_shell_nav_explore(inputs)
	if (locale === "ja") return ja_shell_nav_explore(inputs)
	return en_shell_nav_explore(inputs)
});
