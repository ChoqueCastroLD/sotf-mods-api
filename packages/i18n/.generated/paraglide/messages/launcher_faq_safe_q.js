/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Safe_QInputs */

const en_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Is it safe?`)
};

const es_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Es seguro?`)
};

const de_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ist er sicher?`)
};

const fr_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Est-ce sûr ?`)
};

const it_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`È sicuro?`)
};

const nl_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Is het veilig?`)
};

const pl_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Czy to bezpieczne?`)
};

const pt_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`É seguro?`)
};

const ru_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Это безопасно?`)
};

const sv_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Är den säker?`)
};

const tr_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Güvenli mi?`)
};

const zh_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安全吗？`)
};

const ja_launcher_faq_safe_q = /** @type {(inputs: Launcher_Faq_Safe_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安全ですか？`)
};

/**
* | output |
* | --- |
* | "Is it safe?" |
*
* @param {Launcher_Faq_Safe_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_safe_q = /** @type {((inputs?: Launcher_Faq_Safe_QInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Safe_QInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_safe_q(inputs)
	if (locale === "de") return de_launcher_faq_safe_q(inputs)
	if (locale === "fr") return fr_launcher_faq_safe_q(inputs)
	if (locale === "it") return it_launcher_faq_safe_q(inputs)
	if (locale === "nl") return nl_launcher_faq_safe_q(inputs)
	if (locale === "pl") return pl_launcher_faq_safe_q(inputs)
	if (locale === "pt") return pt_launcher_faq_safe_q(inputs)
	if (locale === "ru") return ru_launcher_faq_safe_q(inputs)
	if (locale === "sv") return sv_launcher_faq_safe_q(inputs)
	if (locale === "tr") return tr_launcher_faq_safe_q(inputs)
	if (locale === "zh") return zh_launcher_faq_safe_q(inputs)
	if (locale === "ja") return ja_launcher_faq_safe_q(inputs)
	return en_launcher_faq_safe_q(inputs)
});
