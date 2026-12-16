/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_From_Manager_LeadInputs */

const en_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`The launcher replaces SotF Mods Manager. Nothing is moved or lost:`)
};

const es_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`El launcher sustituye a SotF Mods Manager. No se mueve ni se pierde nada:`)
};

const de_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Der Launcher ersetzt SotF Mods Manager. Nichts wird verschoben, nichts geht verloren:`)
};

const fr_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le launcher remplace SotF Mods Manager. Rien n’est déplacé ni perdu :`)
};

const it_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Il launcher sostituisce SotF Mods Manager. Niente viene spostato o perso:`)
};

const nl_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De launcher vervangt SotF Mods Manager. Er wordt niets verplaatst en er gaat niets verloren:`)
};

const pl_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher zastępuje SotF Mods Manager. Nic nie zostaje przeniesione ani utracone:`)
};

const pt_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O launcher substitui o SotF Mods Manager. Nada é movido nem perdido:`)
};

const ru_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лаунчер заменяет SotF Mods Manager. Ничего не переносится и не теряется:`)
};

const sv_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launchern ersätter SotF Mods Manager. Inget flyttas och inget försvinner:`)
};

const tr_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcı, SotF Mods Manager'ın yerini alır. Hiçbir şey taşınmaz ya da kaybolmaz:`)
};

const zh_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器取代 SotF Mods Manager。不会移动或丢失任何内容：`)
};

const ja_launcher_from_manager_lead = /** @type {(inputs: Launcher_From_Manager_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーは SotF Mods Manager に代わるものです。移動されたり失われたりするものはありません。`)
};

/**
* | output |
* | --- |
* | "The launcher replaces SotF Mods Manager. Nothing is moved or lost:" |
*
* @param {Launcher_From_Manager_LeadInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_from_manager_lead = /** @type {((inputs?: Launcher_From_Manager_LeadInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_LeadInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_from_manager_lead(inputs)
	if (locale === "de") return de_launcher_from_manager_lead(inputs)
	if (locale === "fr") return fr_launcher_from_manager_lead(inputs)
	if (locale === "it") return it_launcher_from_manager_lead(inputs)
	if (locale === "nl") return nl_launcher_from_manager_lead(inputs)
	if (locale === "pl") return pl_launcher_from_manager_lead(inputs)
	if (locale === "pt") return pt_launcher_from_manager_lead(inputs)
	if (locale === "ru") return ru_launcher_from_manager_lead(inputs)
	if (locale === "sv") return sv_launcher_from_manager_lead(inputs)
	if (locale === "tr") return tr_launcher_from_manager_lead(inputs)
	if (locale === "zh") return zh_launcher_from_manager_lead(inputs)
	if (locale === "ja") return ja_launcher_from_manager_lead(inputs)
	return en_launcher_from_manager_lead(inputs)
});
