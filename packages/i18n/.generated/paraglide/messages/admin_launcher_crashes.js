/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_CrashesInputs */

const en_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crashes`)
};

const es_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fallos`)
};

const de_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Abstürze`)
};

const fr_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plantages`)
};

const it_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crash`)
};

const nl_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crashes`)
};

const pl_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Awarie`)
};

const pt_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Falhas`)
};

const ru_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбои`)
};

const sv_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Krascher`)
};

const tr_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çökmeler`)
};

const zh_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`崩溃`)
};

const ja_admin_launcher_crashes = /** @type {(inputs: Admin_Launcher_CrashesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`クラッシュ`)
};

/**
* | output |
* | --- |
* | "Crashes" |
*
* @param {Admin_Launcher_CrashesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_crashes = /** @type {((inputs?: Admin_Launcher_CrashesInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_CrashesInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_crashes(inputs)
	if (locale === "de") return de_admin_launcher_crashes(inputs)
	if (locale === "fr") return fr_admin_launcher_crashes(inputs)
	if (locale === "it") return it_admin_launcher_crashes(inputs)
	if (locale === "nl") return nl_admin_launcher_crashes(inputs)
	if (locale === "pl") return pl_admin_launcher_crashes(inputs)
	if (locale === "pt") return pt_admin_launcher_crashes(inputs)
	if (locale === "ru") return ru_admin_launcher_crashes(inputs)
	if (locale === "sv") return sv_admin_launcher_crashes(inputs)
	if (locale === "tr") return tr_admin_launcher_crashes(inputs)
	if (locale === "zh") return zh_admin_launcher_crashes(inputs)
	if (locale === "ja") return ja_admin_launcher_crashes(inputs)
	return en_admin_launcher_crashes(inputs)
});
