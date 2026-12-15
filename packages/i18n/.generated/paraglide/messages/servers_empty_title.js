/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Empty_TitleInputs */

const en_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No servers online right now`)
};

const es_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No hay servidores en línea ahora mismo`)
};

const de_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gerade sind keine Server online`)
};

const fr_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucun serveur en ligne pour le moment`)
};

const it_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nessun server online al momento`)
};

const nl_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Er zijn nu geen servers online`)
};

const pl_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Żaden serwer nie jest teraz online`)
};

const pt_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nenhum servidor online agora`)
};

const ru_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сейчас нет серверов онлайн`)
};

const sv_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga servrar är online just nu`)
};

const tr_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şu anda çevrim içi sunucu yok`)
};

const zh_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`当前没有在线的服务器`)
};

const ja_servers_empty_title = /** @type {(inputs: Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`現在オンラインのサーバーはありません`)
};

/**
* | output |
* | --- |
* | "No servers online right now" |
*
* @param {Servers_Empty_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_empty_title = /** @type {((inputs?: Servers_Empty_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Empty_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_empty_title(inputs)
	if (locale === "de") return de_servers_empty_title(inputs)
	if (locale === "fr") return fr_servers_empty_title(inputs)
	if (locale === "it") return it_servers_empty_title(inputs)
	if (locale === "nl") return nl_servers_empty_title(inputs)
	if (locale === "pl") return pl_servers_empty_title(inputs)
	if (locale === "pt") return pt_servers_empty_title(inputs)
	if (locale === "ru") return ru_servers_empty_title(inputs)
	if (locale === "sv") return sv_servers_empty_title(inputs)
	if (locale === "tr") return tr_servers_empty_title(inputs)
	if (locale === "zh") return zh_servers_empty_title(inputs)
	if (locale === "ja") return ja_servers_empty_title(inputs)
	return en_servers_empty_title(inputs)
});
