/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Used_DescriptionInputs */

const en_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`What people open and press in the launcher menu.`)
};

const es_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lo que la gente abre y pulsa en el menú del launcher.`)
};

const de_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Was im Launcher-Menü geöffnet und gedrückt wird.`)
};

const fr_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ce que les joueurs ouvrent et pressent dans le menu du launcher.`)
};

const it_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cosa si apre e si preme nel menu del launcher.`)
};

const nl_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wat mensen openen en indrukken in het launchermenu.`)
};

const pl_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Co ludzie otwierają i naciskają w menu launchera.`)
};

const pt_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O que as pessoas abrem e apertam no menu do launcher.`)
};

const ru_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Что открывают и нажимают в меню лаунчера.`)
};

const sv_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vad folk öppnar och trycker på i launcherns meny.`)
};

const tr_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İnsanların başlatıcı menüsünde açtığı ve bastığı şeyler.`)
};

const zh_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`用户在启动器菜单中打开和点击的内容。`)
};

const ja_admin_launcher_used_description = /** @type {(inputs: Admin_Launcher_Used_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーのメニューで開かれたものと押されたもの。`)
};

/**
* | output |
* | --- |
* | "What people open and press in the launcher menu." |
*
* @param {Admin_Launcher_Used_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_used_description = /** @type {((inputs?: Admin_Launcher_Used_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Used_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_used_description(inputs)
	if (locale === "de") return de_admin_launcher_used_description(inputs)
	if (locale === "fr") return fr_admin_launcher_used_description(inputs)
	if (locale === "it") return it_admin_launcher_used_description(inputs)
	if (locale === "nl") return nl_admin_launcher_used_description(inputs)
	if (locale === "pl") return pl_admin_launcher_used_description(inputs)
	if (locale === "pt") return pt_admin_launcher_used_description(inputs)
	if (locale === "ru") return ru_admin_launcher_used_description(inputs)
	if (locale === "sv") return sv_admin_launcher_used_description(inputs)
	if (locale === "tr") return tr_admin_launcher_used_description(inputs)
	if (locale === "zh") return zh_admin_launcher_used_description(inputs)
	if (locale === "ja") return ja_admin_launcher_used_description(inputs)
	return en_admin_launcher_used_description(inputs)
});
