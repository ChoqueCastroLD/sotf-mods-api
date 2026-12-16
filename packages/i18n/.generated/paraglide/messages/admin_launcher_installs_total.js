/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Installs_TotalInputs */

const en_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installs (90 days)`)
};

const es_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalaciones (90 días)`)
};

const de_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationen (90 Tage)`)
};

const fr_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installations (90 jours)`)
};

const it_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installazioni (90 giorni)`)
};

const nl_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installaties (90 dagen)`)
};

const pl_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalacje (90 dni)`)
};

const pt_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalações (90 dias)`)
};

const ru_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установки (90 дней)`)
};

const sv_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationer (90 dagar)`)
};

const tr_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kurulumlar (90 gün)`)
};

const zh_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安装数（90 天）`)
};

const ja_admin_launcher_installs_total = /** @type {(inputs: Admin_Launcher_Installs_TotalInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`インストール数（90 日）`)
};

/**
* | output |
* | --- |
* | "Installs (90 days)" |
*
* @param {Admin_Launcher_Installs_TotalInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_installs_total = /** @type {((inputs?: Admin_Launcher_Installs_TotalInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Installs_TotalInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_installs_total(inputs)
	if (locale === "de") return de_admin_launcher_installs_total(inputs)
	if (locale === "fr") return fr_admin_launcher_installs_total(inputs)
	if (locale === "it") return it_admin_launcher_installs_total(inputs)
	if (locale === "nl") return nl_admin_launcher_installs_total(inputs)
	if (locale === "pl") return pl_admin_launcher_installs_total(inputs)
	if (locale === "pt") return pt_admin_launcher_installs_total(inputs)
	if (locale === "ru") return ru_admin_launcher_installs_total(inputs)
	if (locale === "sv") return sv_admin_launcher_installs_total(inputs)
	if (locale === "tr") return tr_admin_launcher_installs_total(inputs)
	if (locale === "zh") return zh_admin_launcher_installs_total(inputs)
	if (locale === "ja") return ja_admin_launcher_installs_total(inputs)
	return en_admin_launcher_installs_total(inputs)
});
