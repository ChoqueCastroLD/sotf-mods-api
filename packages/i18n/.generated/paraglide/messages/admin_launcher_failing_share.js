/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Failing_ShareInputs */

const en_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Share`)
};

const es_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Proporción`)
};

const de_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anteil`)
};

const fr_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Part`)
};

const it_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Quota`)
};

const nl_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aandeel`)
};

const pl_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Udział`)
};

const pt_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Proporção`)
};

const ru_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Доля`)
};

const sv_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Andel`)
};

const tr_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oran`)
};

const zh_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`占比`)
};

const ja_admin_launcher_failing_share = /** @type {(inputs: Admin_Launcher_Failing_ShareInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`割合`)
};

/**
* | output |
* | --- |
* | "Share" |
*
* @param {Admin_Launcher_Failing_ShareInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_failing_share = /** @type {((inputs?: Admin_Launcher_Failing_ShareInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_ShareInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_failing_share(inputs)
	if (locale === "de") return de_admin_launcher_failing_share(inputs)
	if (locale === "fr") return fr_admin_launcher_failing_share(inputs)
	if (locale === "it") return it_admin_launcher_failing_share(inputs)
	if (locale === "nl") return nl_admin_launcher_failing_share(inputs)
	if (locale === "pl") return pl_admin_launcher_failing_share(inputs)
	if (locale === "pt") return pt_admin_launcher_failing_share(inputs)
	if (locale === "ru") return ru_admin_launcher_failing_share(inputs)
	if (locale === "sv") return sv_admin_launcher_failing_share(inputs)
	if (locale === "tr") return tr_admin_launcher_failing_share(inputs)
	if (locale === "zh") return zh_admin_launcher_failing_share(inputs)
	if (locale === "ja") return ja_admin_launcher_failing_share(inputs)
	return en_admin_launcher_failing_share(inputs)
});
