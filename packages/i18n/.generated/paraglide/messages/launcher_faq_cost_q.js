/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Cost_QInputs */

const en_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Does it cost anything?`)
};

const es_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Cuesta algo?`)
};

const de_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kostet er etwas?`)
};

const fr_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Est-ce payant ?`)
};

const it_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Costa qualcosa?`)
};

const nl_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kost het iets?`)
};

const pl_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Czy to coś kosztuje?`)
};

const pt_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`É pago?`)
};

const ru_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Это платно?`)
};

const sv_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kostar den något?`)
};

const tr_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ücretli mi?`)
};

const zh_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`要付费吗？`)
};

const ja_launcher_faq_cost_q = /** @type {(inputs: Launcher_Faq_Cost_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`料金はかかりますか？`)
};

/**
* | output |
* | --- |
* | "Does it cost anything?" |
*
* @param {Launcher_Faq_Cost_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_cost_q = /** @type {((inputs?: Launcher_Faq_Cost_QInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Cost_QInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_cost_q(inputs)
	if (locale === "de") return de_launcher_faq_cost_q(inputs)
	if (locale === "fr") return fr_launcher_faq_cost_q(inputs)
	if (locale === "it") return it_launcher_faq_cost_q(inputs)
	if (locale === "nl") return nl_launcher_faq_cost_q(inputs)
	if (locale === "pl") return pl_launcher_faq_cost_q(inputs)
	if (locale === "pt") return pt_launcher_faq_cost_q(inputs)
	if (locale === "ru") return ru_launcher_faq_cost_q(inputs)
	if (locale === "sv") return sv_launcher_faq_cost_q(inputs)
	if (locale === "tr") return tr_launcher_faq_cost_q(inputs)
	if (locale === "zh") return zh_launcher_faq_cost_q(inputs)
	if (locale === "ja") return ja_launcher_faq_cost_q(inputs)
	return en_launcher_faq_cost_q(inputs)
});
