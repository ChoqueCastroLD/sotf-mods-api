/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Landing_More_BuildsInputs */

const en_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Builds of the week`)
};

const es_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Construcciones de la semana`)
};

const de_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bauten der Woche`)
};

const fr_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Constructions de la semaine`)
};

const it_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Costruzioni della settimana`)
};

const nl_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bouwwerken van de week`)
};

const pl_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Budowle tygodnia`)
};

const pt_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Construções da semana`)
};

const ru_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Постройки недели`)
};

const sv_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Veckans byggen`)
};

const tr_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Haftanın yapıları`)
};

const zh_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`本周建筑`)
};

const ja_landing_more_builds = /** @type {(inputs: Landing_More_BuildsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今週の建築`)
};

/**
* | output |
* | --- |
* | "Builds of the week" |
*
* @param {Landing_More_BuildsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const landing_more_builds = /** @type {((inputs?: Landing_More_BuildsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Landing_More_BuildsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_landing_more_builds(inputs)
	if (locale === "de") return de_landing_more_builds(inputs)
	if (locale === "fr") return fr_landing_more_builds(inputs)
	if (locale === "it") return it_landing_more_builds(inputs)
	if (locale === "nl") return nl_landing_more_builds(inputs)
	if (locale === "pl") return pl_landing_more_builds(inputs)
	if (locale === "pt") return pt_landing_more_builds(inputs)
	if (locale === "ru") return ru_landing_more_builds(inputs)
	if (locale === "sv") return sv_landing_more_builds(inputs)
	if (locale === "tr") return tr_landing_more_builds(inputs)
	if (locale === "zh") return zh_landing_more_builds(inputs)
	if (locale === "ja") return ja_landing_more_builds(inputs)
	return en_landing_more_builds(inputs)
});
