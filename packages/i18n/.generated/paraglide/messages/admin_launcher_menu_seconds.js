/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Menu_SecondsInputs */

const en_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seconds in the menu (median)`)
};

const es_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Segundos en el menú (mediana)`)
};

const de_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sekunden im Menü (Median)`)
};

const fr_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Secondes dans le menu (médiane)`)
};

const it_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Secondi nel menu (mediana)`)
};

const nl_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seconden in het menu (mediaan)`)
};

const pl_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sekundy w menu (mediana)`)
};

const pt_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Segundos no menu (mediana)`)
};

const ru_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Секунд в меню (медиана)`)
};

const sv_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sekunder i menyn (median)`)
};

const tr_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menüde geçen saniye (ortanca)`)
};

const zh_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在菜单停留秒数（中位数）`)
};

const ja_admin_launcher_menu_seconds = /** @type {(inputs: Admin_Launcher_Menu_SecondsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`メニューでの滞在秒数（中央値）`)
};

/**
* | output |
* | --- |
* | "Seconds in the menu (median)" |
*
* @param {Admin_Launcher_Menu_SecondsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_menu_seconds = /** @type {((inputs?: Admin_Launcher_Menu_SecondsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Menu_SecondsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_menu_seconds(inputs)
	if (locale === "de") return de_admin_launcher_menu_seconds(inputs)
	if (locale === "fr") return fr_admin_launcher_menu_seconds(inputs)
	if (locale === "it") return it_admin_launcher_menu_seconds(inputs)
	if (locale === "nl") return nl_admin_launcher_menu_seconds(inputs)
	if (locale === "pl") return pl_admin_launcher_menu_seconds(inputs)
	if (locale === "pt") return pt_admin_launcher_menu_seconds(inputs)
	if (locale === "ru") return ru_admin_launcher_menu_seconds(inputs)
	if (locale === "sv") return sv_admin_launcher_menu_seconds(inputs)
	if (locale === "tr") return tr_admin_launcher_menu_seconds(inputs)
	if (locale === "zh") return zh_admin_launcher_menu_seconds(inputs)
	if (locale === "ja") return ja_admin_launcher_menu_seconds(inputs)
	return en_admin_launcher_menu_seconds(inputs)
});
