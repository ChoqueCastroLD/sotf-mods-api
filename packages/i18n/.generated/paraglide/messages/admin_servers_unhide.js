/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_UnhideInputs */

const en_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Show again`)
};

const es_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Volver a mostrar`)
};

const de_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wieder anzeigen`)
};

const fr_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Afficher à nouveau`)
};

const it_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mostra di nuovo`)
};

const nl_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Weer tonen`)
};

const pl_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pokaż ponownie`)
};

const pt_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mostrar de novo`)
};

const ru_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать снова`)
};

const sv_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa igen`)
};

const tr_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yeniden göster`)
};

const zh_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`重新显示`)
};

const ja_admin_servers_unhide = /** @type {(inputs: Admin_Servers_UnhideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`再表示する`)
};

/**
* | output |
* | --- |
* | "Show again" |
*
* @param {Admin_Servers_UnhideInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_unhide = /** @type {((inputs?: Admin_Servers_UnhideInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_UnhideInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_unhide(inputs)
	if (locale === "de") return de_admin_servers_unhide(inputs)
	if (locale === "fr") return fr_admin_servers_unhide(inputs)
	if (locale === "it") return it_admin_servers_unhide(inputs)
	if (locale === "nl") return nl_admin_servers_unhide(inputs)
	if (locale === "pl") return pl_admin_servers_unhide(inputs)
	if (locale === "pt") return pt_admin_servers_unhide(inputs)
	if (locale === "ru") return ru_admin_servers_unhide(inputs)
	if (locale === "sv") return sv_admin_servers_unhide(inputs)
	if (locale === "tr") return tr_admin_servers_unhide(inputs)
	if (locale === "zh") return zh_admin_servers_unhide(inputs)
	if (locale === "ja") return ja_admin_servers_unhide(inputs)
	return en_admin_servers_unhide(inputs)
});
