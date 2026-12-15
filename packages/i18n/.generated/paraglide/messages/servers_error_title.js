/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Error_TitleInputs */

const en_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not load the servers`)
};

const es_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudieron cargar los servidores`)
};

const de_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Die Server konnten nicht geladen werden`)
};

const fr_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible de charger les serveurs`)
};

const it_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile caricare i server`)
};

const nl_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan de servers niet laden`)
};

const pl_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się wczytać serwerów`)
};

const pt_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível carregar os servidores`)
};

const ru_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить серверы`)
};

const sv_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ladda servrarna`)
};

const tr_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucular yüklenemedi`)
};

const zh_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法加载服务器`)
};

const ja_servers_error_title = /** @type {(inputs: Servers_Error_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーを読み込めませんでした`)
};

/**
* | output |
* | --- |
* | "Could not load the servers" |
*
* @param {Servers_Error_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_error_title = /** @type {((inputs?: Servers_Error_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Error_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_error_title(inputs)
	if (locale === "de") return de_servers_error_title(inputs)
	if (locale === "fr") return fr_servers_error_title(inputs)
	if (locale === "it") return it_servers_error_title(inputs)
	if (locale === "nl") return nl_servers_error_title(inputs)
	if (locale === "pl") return pl_servers_error_title(inputs)
	if (locale === "pt") return pt_servers_error_title(inputs)
	if (locale === "ru") return ru_servers_error_title(inputs)
	if (locale === "sv") return sv_servers_error_title(inputs)
	if (locale === "tr") return tr_servers_error_title(inputs)
	if (locale === "zh") return zh_servers_error_title(inputs)
	if (locale === "ja") return ja_servers_error_title(inputs)
	return en_servers_error_title(inputs)
});
