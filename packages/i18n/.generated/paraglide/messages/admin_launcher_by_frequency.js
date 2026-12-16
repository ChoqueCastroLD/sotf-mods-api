/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_By_FrequencyInputs */

const en_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Days used in the period`)
};

const es_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Días de uso en el periodo`)
};

const de_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nutzungstage im Zeitraum`)
};

const fr_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jours d’utilisation sur la période`)
};

const it_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Giorni di utilizzo nel periodo`)
};

const nl_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dagen gebruikt in de periode`)
};

const pl_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dni użycia w okresie`)
};

const pt_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dias de uso no período`)
};

const ru_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Дней использования за период`)
};

const sv_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användningsdagar under perioden`)
};

const tr_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dönemde kullanılan gün`)
};

const zh_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`期间内使用天数`)
};

const ja_admin_launcher_by_frequency = /** @type {(inputs: Admin_Launcher_By_FrequencyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`期間内の利用日数`)
};

/**
* | output |
* | --- |
* | "Days used in the period" |
*
* @param {Admin_Launcher_By_FrequencyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_by_frequency = /** @type {((inputs?: Admin_Launcher_By_FrequencyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_By_FrequencyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_by_frequency(inputs)
	if (locale === "de") return de_admin_launcher_by_frequency(inputs)
	if (locale === "fr") return fr_admin_launcher_by_frequency(inputs)
	if (locale === "it") return it_admin_launcher_by_frequency(inputs)
	if (locale === "nl") return nl_admin_launcher_by_frequency(inputs)
	if (locale === "pl") return pl_admin_launcher_by_frequency(inputs)
	if (locale === "pt") return pt_admin_launcher_by_frequency(inputs)
	if (locale === "ru") return ru_admin_launcher_by_frequency(inputs)
	if (locale === "sv") return sv_admin_launcher_by_frequency(inputs)
	if (locale === "tr") return tr_admin_launcher_by_frequency(inputs)
	if (locale === "zh") return zh_admin_launcher_by_frequency(inputs)
	if (locale === "ja") return ja_admin_launcher_by_frequency(inputs)
	return en_admin_launcher_by_frequency(inputs)
});
