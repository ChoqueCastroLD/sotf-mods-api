/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Setups_HintInputs */

const en_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Counted from the installer User-Agent`)
};

const es_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Contadas por el User-Agent del instalador`)
};

const de_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gezählt anhand des User-Agent des Installers`)
};

const fr_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Comptées d’après le User-Agent de l’installeur`)
};

const it_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Conteggiate dallo User-Agent dell’installer`)
};

const nl_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geteld op basis van de User-Agent van de installer`)
};

const pl_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Liczone na podstawie User-Agent instalatora`)
};

const pt_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Contadas pelo User-Agent do instalador`)
};

const ru_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Считается по User-Agent установщика`)
};

const sv_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Räknas från installerarens User-Agent`)
};

const tr_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kurulum programının User-Agent değerinden sayılır`)
};

const zh_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`根据安装程序的 User-Agent 统计`)
};

const ja_admin_launcher_setups_hint = /** @type {(inputs: Admin_Launcher_Setups_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`インストーラーの User-Agent から集計`)
};

/**
* | output |
* | --- |
* | "Counted from the installer User-Agent" |
*
* @param {Admin_Launcher_Setups_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_setups_hint = /** @type {((inputs?: Admin_Launcher_Setups_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Setups_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_setups_hint(inputs)
	if (locale === "de") return de_admin_launcher_setups_hint(inputs)
	if (locale === "fr") return fr_admin_launcher_setups_hint(inputs)
	if (locale === "it") return it_admin_launcher_setups_hint(inputs)
	if (locale === "nl") return nl_admin_launcher_setups_hint(inputs)
	if (locale === "pl") return pl_admin_launcher_setups_hint(inputs)
	if (locale === "pt") return pt_admin_launcher_setups_hint(inputs)
	if (locale === "ru") return ru_admin_launcher_setups_hint(inputs)
	if (locale === "sv") return sv_admin_launcher_setups_hint(inputs)
	if (locale === "tr") return tr_admin_launcher_setups_hint(inputs)
	if (locale === "zh") return zh_admin_launcher_setups_hint(inputs)
	if (locale === "ja") return ja_admin_launcher_setups_hint(inputs)
	return en_admin_launcher_setups_hint(inputs)
});
