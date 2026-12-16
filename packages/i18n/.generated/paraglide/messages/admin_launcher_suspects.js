/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_SuspectsInputs */

const en_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Suspects`)
};

const es_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sospechosos`)
};

const de_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verdächtige`)
};

const fr_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Suspects`)
};

const it_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sospette`)
};

const nl_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verdachten`)
};

const pl_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Podejrzane`)
};

const pt_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Suspeitos`)
};

const ru_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подозреваемые`)
};

const sv_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Misstänkta`)
};

const tr_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şüpheliler`)
};

const zh_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`嫌疑模组`)
};

const ja_admin_launcher_suspects = /** @type {(inputs: Admin_Launcher_SuspectsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`原因候補`)
};

/**
* | output |
* | --- |
* | "Suspects" |
*
* @param {Admin_Launcher_SuspectsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_suspects = /** @type {((inputs?: Admin_Launcher_SuspectsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_SuspectsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_suspects(inputs)
	if (locale === "de") return de_admin_launcher_suspects(inputs)
	if (locale === "fr") return fr_admin_launcher_suspects(inputs)
	if (locale === "it") return it_admin_launcher_suspects(inputs)
	if (locale === "nl") return nl_admin_launcher_suspects(inputs)
	if (locale === "pl") return pl_admin_launcher_suspects(inputs)
	if (locale === "pt") return pt_admin_launcher_suspects(inputs)
	if (locale === "ru") return ru_admin_launcher_suspects(inputs)
	if (locale === "sv") return sv_admin_launcher_suspects(inputs)
	if (locale === "tr") return tr_admin_launcher_suspects(inputs)
	if (locale === "zh") return zh_admin_launcher_suspects(inputs)
	if (locale === "ja") return ja_admin_launcher_suspects(inputs)
	return en_admin_launcher_suspects(inputs)
});
