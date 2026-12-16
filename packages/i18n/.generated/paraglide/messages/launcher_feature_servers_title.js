/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Servers_TitleInputs */

const en_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server browser`)
};

const es_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Explorador de servidores`)
};

const de_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverbrowser`)
};

const fr_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Navigateur de serveurs`)
};

const it_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Browser dei server`)
};

const nl_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverbrowser`)
};

const pl_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Przeglądarka serwerów`)
};

const pt_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Navegador de servidores`)
};

const ru_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Список серверов`)
};

const sv_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverlista`)
};

const tr_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucu tarayıcısı`)
};

const zh_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器浏览器`)
};

const ja_launcher_feature_servers_title = /** @type {(inputs: Launcher_Feature_Servers_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーブラウザ`)
};

/**
* | output |
* | --- |
* | "Server browser" |
*
* @param {Launcher_Feature_Servers_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_servers_title = /** @type {((inputs?: Launcher_Feature_Servers_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Servers_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_servers_title(inputs)
	if (locale === "de") return de_launcher_feature_servers_title(inputs)
	if (locale === "fr") return fr_launcher_feature_servers_title(inputs)
	if (locale === "it") return it_launcher_feature_servers_title(inputs)
	if (locale === "nl") return nl_launcher_feature_servers_title(inputs)
	if (locale === "pl") return pl_launcher_feature_servers_title(inputs)
	if (locale === "pt") return pt_launcher_feature_servers_title(inputs)
	if (locale === "ru") return ru_launcher_feature_servers_title(inputs)
	if (locale === "sv") return sv_launcher_feature_servers_title(inputs)
	if (locale === "tr") return tr_launcher_feature_servers_title(inputs)
	if (locale === "zh") return zh_launcher_feature_servers_title(inputs)
	if (locale === "ja") return ja_launcher_feature_servers_title(inputs)
	return en_launcher_feature_servers_title(inputs)
});
