/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_UnfeatureInputs */

const en_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remove from featured`)
};

const es_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Quitar de destacados`)
};

const de_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht mehr hervorheben`)
};

const fr_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Retirer de la mise en avant`)
};

const it_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Togli dall’evidenza`)
};

const nl_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet meer uitlichten`)
};

const pl_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usuń z wyróżnionych`)
};

const pt_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remover dos destaques`)
};

const ru_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Убрать из избранного`)
};

const sv_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort från utvalda`)
};

const tr_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öne çıkanlardan kaldır`)
};

const zh_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`取消推荐`)
};

const ja_admin_servers_unfeature = /** @type {(inputs: Admin_Servers_UnfeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`注目から外す`)
};

/**
* | output |
* | --- |
* | "Remove from featured" |
*
* @param {Admin_Servers_UnfeatureInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_unfeature = /** @type {((inputs?: Admin_Servers_UnfeatureInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_UnfeatureInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_unfeature(inputs)
	if (locale === "de") return de_admin_servers_unfeature(inputs)
	if (locale === "fr") return fr_admin_servers_unfeature(inputs)
	if (locale === "it") return it_admin_servers_unfeature(inputs)
	if (locale === "nl") return nl_admin_servers_unfeature(inputs)
	if (locale === "pl") return pl_admin_servers_unfeature(inputs)
	if (locale === "pt") return pt_admin_servers_unfeature(inputs)
	if (locale === "ru") return ru_admin_servers_unfeature(inputs)
	if (locale === "sv") return sv_admin_servers_unfeature(inputs)
	if (locale === "tr") return tr_admin_servers_unfeature(inputs)
	if (locale === "zh") return zh_admin_servers_unfeature(inputs)
	if (locale === "ja") return ja_admin_servers_unfeature(inputs)
	return en_admin_servers_unfeature(inputs)
});
