/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Landing_Spotlight_HintInputs */

const en_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Older mods worth another look. New picks every 12 hours.`)
};

const es_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods con más tiempo que merecen otra mirada. Cambian cada 12 horas.`)
};

const de_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ältere Mods, die einen zweiten Blick wert sind. Alle 12 Stunden neu.`)
};

const fr_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Des mods plus anciens à redécouvrir. Nouvelle sélection toutes les 12 heures.`)
};

const it_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod meno recenti che meritano un’altra occhiata. Cambiano ogni 12 ore.`)
};

const nl_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oudere mods die een tweede blik waard zijn. Elke 12 uur nieuwe.`)
};

const pl_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Starsze mody warte ponownego spojrzenia. Nowy wybór co 12 godzin.`)
};

const pt_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods mais antigos que merecem outra olhada. Mudam a cada 12 horas.`)
};

const ru_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Моды постарше, на которые стоит взглянуть ещё раз. Новая подборка каждые 12 часов.`)
};

const sv_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Äldre moddar som är värda en ny titt. Nytt urval var tolfte timme.`)
};

const tr_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yeniden bakmaya değer eski modlar. 12 saatte bir değişir.`)
};

const zh_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`值得再看一眼的老模组，每 12 小时更换一批。`)
};

const ja_landing_spotlight_hint = /** @type {(inputs: Landing_Spotlight_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`もう一度見てほしい少し前のMOD。12時間ごとに入れ替わります。`)
};

/**
* | output |
* | --- |
* | "Older mods worth another look. New picks every 12 hours." |
*
* @param {Landing_Spotlight_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const landing_spotlight_hint = /** @type {((inputs?: Landing_Spotlight_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Landing_Spotlight_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_landing_spotlight_hint(inputs)
	if (locale === "de") return de_landing_spotlight_hint(inputs)
	if (locale === "fr") return fr_landing_spotlight_hint(inputs)
	if (locale === "it") return it_landing_spotlight_hint(inputs)
	if (locale === "nl") return nl_landing_spotlight_hint(inputs)
	if (locale === "pl") return pl_landing_spotlight_hint(inputs)
	if (locale === "pt") return pt_landing_spotlight_hint(inputs)
	if (locale === "ru") return ru_landing_spotlight_hint(inputs)
	if (locale === "sv") return sv_landing_spotlight_hint(inputs)
	if (locale === "tr") return tr_landing_spotlight_hint(inputs)
	if (locale === "zh") return zh_landing_spotlight_hint(inputs)
	if (locale === "ja") return ja_landing_spotlight_hint(inputs)
	return en_landing_spotlight_hint(inputs)
});
