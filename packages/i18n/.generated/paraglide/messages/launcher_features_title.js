/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Features_TitleInputs */

const en_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`What it does`)
};

const es_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Qué hace`)
};

const de_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Was er kann`)
};

const fr_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ce qu’il fait`)
};

const it_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cosa fa`)
};

const nl_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wat hij doet`)
};

const pl_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Co potrafi`)
};

const pt_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O que ele faz`)
};

const ru_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Что он умеет`)
};

const sv_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vad den gör`)
};

const tr_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neler yapar`)
};

const zh_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`功能`)
};

const ja_launcher_features_title = /** @type {(inputs: Launcher_Features_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`できること`)
};

/**
* | output |
* | --- |
* | "What it does" |
*
* @param {Launcher_Features_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_features_title = /** @type {((inputs?: Launcher_Features_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Features_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_features_title(inputs)
	if (locale === "de") return de_launcher_features_title(inputs)
	if (locale === "fr") return fr_launcher_features_title(inputs)
	if (locale === "it") return it_launcher_features_title(inputs)
	if (locale === "nl") return nl_launcher_features_title(inputs)
	if (locale === "pl") return pl_launcher_features_title(inputs)
	if (locale === "pt") return pt_launcher_features_title(inputs)
	if (locale === "ru") return ru_launcher_features_title(inputs)
	if (locale === "sv") return sv_launcher_features_title(inputs)
	if (locale === "tr") return tr_launcher_features_title(inputs)
	if (locale === "zh") return zh_launcher_features_title(inputs)
	if (locale === "ja") return ja_launcher_features_title(inputs)
	return en_launcher_features_title(inputs)
});
