/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Auth_Menu_ModderInputs */

const en_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const es_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const de_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const fr_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const it_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const nl_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const pl_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const pt_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const ru_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const sv_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const tr_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const zh_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

const ja_auth_menu_modder = /** @type {(inputs: Auth_Menu_ModderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modder`)
};

/**
* | output |
* | --- |
* | "Modder" |
*
* @param {Auth_Menu_ModderInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const auth_menu_modder = /** @type {((inputs?: Auth_Menu_ModderInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Auth_Menu_ModderInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_auth_menu_modder(inputs)
	if (locale === "de") return de_auth_menu_modder(inputs)
	if (locale === "fr") return fr_auth_menu_modder(inputs)
	if (locale === "it") return it_auth_menu_modder(inputs)
	if (locale === "nl") return nl_auth_menu_modder(inputs)
	if (locale === "pl") return pl_auth_menu_modder(inputs)
	if (locale === "pt") return pt_auth_menu_modder(inputs)
	if (locale === "ru") return ru_auth_menu_modder(inputs)
	if (locale === "sv") return sv_auth_menu_modder(inputs)
	if (locale === "tr") return tr_auth_menu_modder(inputs)
	if (locale === "zh") return zh_auth_menu_modder(inputs)
	if (locale === "ja") return ja_auth_menu_modder(inputs)
	return en_auth_menu_modder(inputs)
});
