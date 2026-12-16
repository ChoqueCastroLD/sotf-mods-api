/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Active_30dInputs */

const en_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Active this month`)
};

const es_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Activos este mes`)
};

const de_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Diesen Monat aktiv`)
};

const fr_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Actifs ce mois-ci`)
};

const it_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Attivi questo mese`)
};

const nl_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Actief deze maand`)
};

const pl_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktywni w tym miesiącu`)
};

const pt_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ativos este mês`)
};

const ru_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активны в этом месяце`)
};

const sv_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiva den här månaden`)
};

const tr_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu ay aktif`)
};

const zh_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`本月活跃`)
};

const ja_admin_launcher_active_30d = /** @type {(inputs: Admin_Launcher_Active_30dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今月のアクティブ`)
};

/**
* | output |
* | --- |
* | "Active this month" |
*
* @param {Admin_Launcher_Active_30dInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_active_30d = /** @type {((inputs?: Admin_Launcher_Active_30dInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Active_30dInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_active_30d(inputs)
	if (locale === "de") return de_admin_launcher_active_30d(inputs)
	if (locale === "fr") return fr_admin_launcher_active_30d(inputs)
	if (locale === "it") return it_admin_launcher_active_30d(inputs)
	if (locale === "nl") return nl_admin_launcher_active_30d(inputs)
	if (locale === "pl") return pl_admin_launcher_active_30d(inputs)
	if (locale === "pt") return pt_admin_launcher_active_30d(inputs)
	if (locale === "ru") return ru_admin_launcher_active_30d(inputs)
	if (locale === "sv") return sv_admin_launcher_active_30d(inputs)
	if (locale === "tr") return tr_admin_launcher_active_30d(inputs)
	if (locale === "zh") return zh_admin_launcher_active_30d(inputs)
	if (locale === "ja") return ja_admin_launcher_active_30d(inputs)
	return en_admin_launcher_active_30d(inputs)
});
