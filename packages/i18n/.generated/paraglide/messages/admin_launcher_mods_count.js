/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Admin_Launcher_Mods_CountInputs */

const en_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mods`)
};

const es_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mods`)
};

const de_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} Mods`)
};

const fr_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mods`)
};

const it_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mod`)
};

const nl_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mods`)
};

const pl_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mody: ${i?.count}`)
};

const pt_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mods`)
};

const ru_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Модов: ${i?.count}`)
};

const sv_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mods`)
};

const tr_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} mod`)
};

const zh_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} 个模组`)
};

const ja_admin_launcher_mods_count = /** @type {(inputs: Admin_Launcher_Mods_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`モッド ${i?.count} 件`)
};

/**
* | output |
* | --- |
* | "{count} mods" |
*
* @param {Admin_Launcher_Mods_CountInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_mods_count = /** @type {((inputs: Admin_Launcher_Mods_CountInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Mods_CountInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_mods_count(inputs)
	if (locale === "de") return de_admin_launcher_mods_count(inputs)
	if (locale === "fr") return fr_admin_launcher_mods_count(inputs)
	if (locale === "it") return it_admin_launcher_mods_count(inputs)
	if (locale === "nl") return nl_admin_launcher_mods_count(inputs)
	if (locale === "pl") return pl_admin_launcher_mods_count(inputs)
	if (locale === "pt") return pt_admin_launcher_mods_count(inputs)
	if (locale === "ru") return ru_admin_launcher_mods_count(inputs)
	if (locale === "sv") return sv_admin_launcher_mods_count(inputs)
	if (locale === "tr") return tr_admin_launcher_mods_count(inputs)
	if (locale === "zh") return zh_admin_launcher_mods_count(inputs)
	if (locale === "ja") return ja_admin_launcher_mods_count(inputs)
	return en_admin_launcher_mods_count(inputs)
});
