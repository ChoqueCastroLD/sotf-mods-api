/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Used_KeyInputs */

const en_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Page or button`)
};

const es_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Página o botón`)
};

const de_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seite oder Schaltfläche`)
};

const fr_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Page ou bouton`)
};

const it_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pagina o pulsante`)
};

const nl_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pagina of knop`)
};

const pl_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Strona lub przycisk`)
};

const pt_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Página ou botão`)
};

const ru_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Страница или кнопка`)
};

const sv_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sida eller knapp`)
};

const tr_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sayfa veya düğme`)
};

const zh_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`页面或按钮`)
};

const ja_admin_launcher_used_key = /** @type {(inputs: Admin_Launcher_Used_KeyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ページまたはボタン`)
};

/**
* | output |
* | --- |
* | "Page or button" |
*
* @param {Admin_Launcher_Used_KeyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_used_key = /** @type {((inputs?: Admin_Launcher_Used_KeyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Used_KeyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_used_key(inputs)
	if (locale === "de") return de_admin_launcher_used_key(inputs)
	if (locale === "fr") return fr_admin_launcher_used_key(inputs)
	if (locale === "it") return it_admin_launcher_used_key(inputs)
	if (locale === "nl") return nl_admin_launcher_used_key(inputs)
	if (locale === "pl") return pl_admin_launcher_used_key(inputs)
	if (locale === "pt") return pt_admin_launcher_used_key(inputs)
	if (locale === "ru") return ru_admin_launcher_used_key(inputs)
	if (locale === "sv") return sv_admin_launcher_used_key(inputs)
	if (locale === "tr") return tr_admin_launcher_used_key(inputs)
	if (locale === "zh") return zh_admin_launcher_used_key(inputs)
	if (locale === "ja") return ja_admin_launcher_used_key(inputs)
	return en_admin_launcher_used_key(inputs)
});
