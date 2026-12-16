/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_From_Manager_TitleInputs */

const en_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Coming from SotF Mods Manager`)
};

const es_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Si vienes de SotF Mods Manager`)
};

const de_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Umstieg von SotF Mods Manager`)
};

const fr_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Si vous utilisiez SotF Mods Manager`)
};

const it_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Se usavi SotF Mods Manager`)
};

const nl_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Overstappen van SotF Mods Manager`)
};

const pl_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Przejście z SotF Mods Manager`)
};

const pt_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vindo do SotF Mods Manager`)
};

const ru_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Переход с SotF Mods Manager`)
};

const sv_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Från SotF Mods Manager`)
};

const tr_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Manager'dan geçiş`)
};

const zh_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`从 SotF Mods Manager 迁移`)
};

const ja_launcher_from_manager_title = /** @type {(inputs: Launcher_From_Manager_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Manager から移行する場合`)
};

/**
* | output |
* | --- |
* | "Coming from SotF Mods Manager" |
*
* @param {Launcher_From_Manager_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_from_manager_title = /** @type {((inputs?: Launcher_From_Manager_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_from_manager_title(inputs)
	if (locale === "de") return de_launcher_from_manager_title(inputs)
	if (locale === "fr") return fr_launcher_from_manager_title(inputs)
	if (locale === "it") return it_launcher_from_manager_title(inputs)
	if (locale === "nl") return nl_launcher_from_manager_title(inputs)
	if (locale === "pl") return pl_launcher_from_manager_title(inputs)
	if (locale === "pt") return pt_launcher_from_manager_title(inputs)
	if (locale === "ru") return ru_launcher_from_manager_title(inputs)
	if (locale === "sv") return sv_launcher_from_manager_title(inputs)
	if (locale === "tr") return tr_launcher_from_manager_title(inputs)
	if (locale === "zh") return zh_launcher_from_manager_title(inputs)
	if (locale === "ja") return ja_launcher_from_manager_title(inputs)
	return en_launcher_from_manager_title(inputs)
});
