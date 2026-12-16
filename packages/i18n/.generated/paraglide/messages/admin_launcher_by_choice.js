/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_By_ChoiceInputs */

const en_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menu choice`)
};

const es_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Opción del menú`)
};

const de_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menüauswahl`)
};

const fr_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Choix du menu`)
};

const it_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scelta del menu`)
};

const nl_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menukeuze`)
};

const pl_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wybór w menu`)
};

const pt_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Escolha no menu`)
};

const ru_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выбор в меню`)
};

const sv_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menyval`)
};

const tr_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menü seçimi`)
};

const zh_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`菜单选项`)
};

const ja_admin_launcher_by_choice = /** @type {(inputs: Admin_Launcher_By_ChoiceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`メニューの選択`)
};

/**
* | output |
* | --- |
* | "Menu choice" |
*
* @param {Admin_Launcher_By_ChoiceInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_by_choice = /** @type {((inputs?: Admin_Launcher_By_ChoiceInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_By_ChoiceInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_by_choice(inputs)
	if (locale === "de") return de_admin_launcher_by_choice(inputs)
	if (locale === "fr") return fr_admin_launcher_by_choice(inputs)
	if (locale === "it") return it_admin_launcher_by_choice(inputs)
	if (locale === "nl") return nl_admin_launcher_by_choice(inputs)
	if (locale === "pl") return pl_admin_launcher_by_choice(inputs)
	if (locale === "pt") return pt_admin_launcher_by_choice(inputs)
	if (locale === "ru") return ru_admin_launcher_by_choice(inputs)
	if (locale === "sv") return sv_admin_launcher_by_choice(inputs)
	if (locale === "tr") return tr_admin_launcher_by_choice(inputs)
	if (locale === "zh") return zh_admin_launcher_by_choice(inputs)
	if (locale === "ja") return ja_admin_launcher_by_choice(inputs)
	return en_admin_launcher_by_choice(inputs)
});
