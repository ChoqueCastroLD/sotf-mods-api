/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_LoadingInputs */

const en_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loading servers`)
};

const es_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cargando servidores`)
};

const de_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server werden geladen`)
};

const fr_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chargement des serveurs`)
};

const it_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Caricamento dei server`)
};

const nl_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers laden`)
};

const pl_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wczytywanie serwerów`)
};

const pt_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Carregando servidores`)
};

const ru_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Загрузка серверов`)
};

const sv_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läser in servrar`)
};

const tr_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucular yükleniyor`)
};

const zh_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`正在加载服务器`)
};

const ja_admin_servers_loading = /** @type {(inputs: Admin_Servers_LoadingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーを読み込み中`)
};

/**
* | output |
* | --- |
* | "Loading servers" |
*
* @param {Admin_Servers_LoadingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_loading = /** @type {((inputs?: Admin_Servers_LoadingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_LoadingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_loading(inputs)
	if (locale === "de") return de_admin_servers_loading(inputs)
	if (locale === "fr") return fr_admin_servers_loading(inputs)
	if (locale === "it") return it_admin_servers_loading(inputs)
	if (locale === "nl") return nl_admin_servers_loading(inputs)
	if (locale === "pl") return pl_admin_servers_loading(inputs)
	if (locale === "pt") return pt_admin_servers_loading(inputs)
	if (locale === "ru") return ru_admin_servers_loading(inputs)
	if (locale === "sv") return sv_admin_servers_loading(inputs)
	if (locale === "tr") return tr_admin_servers_loading(inputs)
	if (locale === "zh") return zh_admin_servers_loading(inputs)
	if (locale === "ja") return ja_admin_servers_loading(inputs)
	return en_admin_servers_loading(inputs)
});
