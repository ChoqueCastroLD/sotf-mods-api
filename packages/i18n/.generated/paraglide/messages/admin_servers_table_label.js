/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Table_LabelInputs */

const en_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Directory servers`)
};

const es_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores del directorio`)
};

const de_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server im Verzeichnis`)
};

const fr_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs de l’annuaire`)
};

const it_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server della directory`)
};

const nl_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers in de lijst`)
};

const pl_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery w katalogu`)
};

const pt_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores do diretório`)
};

const ru_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы каталога`)
};

const sv_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar i katalogen`)
};

const tr_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dizindeki sunucular`)
};

const zh_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`目录中的服务器`)
};

const ja_admin_servers_table_label = /** @type {(inputs: Admin_Servers_Table_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ディレクトリのサーバー`)
};

/**
* | output |
* | --- |
* | "Directory servers" |
*
* @param {Admin_Servers_Table_LabelInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_table_label = /** @type {((inputs?: Admin_Servers_Table_LabelInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Table_LabelInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_table_label(inputs)
	if (locale === "de") return de_admin_servers_table_label(inputs)
	if (locale === "fr") return fr_admin_servers_table_label(inputs)
	if (locale === "it") return it_admin_servers_table_label(inputs)
	if (locale === "nl") return nl_admin_servers_table_label(inputs)
	if (locale === "pl") return pl_admin_servers_table_label(inputs)
	if (locale === "pt") return pt_admin_servers_table_label(inputs)
	if (locale === "ru") return ru_admin_servers_table_label(inputs)
	if (locale === "sv") return sv_admin_servers_table_label(inputs)
	if (locale === "tr") return tr_admin_servers_table_label(inputs)
	if (locale === "zh") return zh_admin_servers_table_label(inputs)
	if (locale === "ja") return ja_admin_servers_table_label(inputs)
	return en_admin_servers_table_label(inputs)
});
