/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_UnpromoteInputs */

const en_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remove from promoted`)
};

const es_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Quitar de promocionados`)
};

const de_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht mehr hervorheben`)
};

const fr_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ne plus mettre en avant`)
};

const it_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rimuovi dai promossi`)
};

const nl_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet meer promoten`)
};

const pl_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usuń z promowanych`)
};

const pt_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remover dos promovidos`)
};

const ru_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Убрать из продвигаемых`)
};

const sv_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sluta framhäva`)
};

const tr_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tanıtımdan kaldır`)
};

const zh_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`取消推广`)
};

const ja_admin_servers_unpromote = /** @type {(inputs: Admin_Servers_UnpromoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロモーションを解除`)
};

/**
* | output |
* | --- |
* | "Remove from promoted" |
*
* @param {Admin_Servers_UnpromoteInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_unpromote = /** @type {((inputs?: Admin_Servers_UnpromoteInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_UnpromoteInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_unpromote(inputs)
	if (locale === "de") return de_admin_servers_unpromote(inputs)
	if (locale === "fr") return fr_admin_servers_unpromote(inputs)
	if (locale === "it") return it_admin_servers_unpromote(inputs)
	if (locale === "nl") return nl_admin_servers_unpromote(inputs)
	if (locale === "pl") return pl_admin_servers_unpromote(inputs)
	if (locale === "pt") return pt_admin_servers_unpromote(inputs)
	if (locale === "ru") return ru_admin_servers_unpromote(inputs)
	if (locale === "sv") return sv_admin_servers_unpromote(inputs)
	if (locale === "tr") return tr_admin_servers_unpromote(inputs)
	if (locale === "zh") return zh_admin_servers_unpromote(inputs)
	if (locale === "ja") return ja_admin_servers_unpromote(inputs)
	return en_admin_servers_unpromote(inputs)
});
