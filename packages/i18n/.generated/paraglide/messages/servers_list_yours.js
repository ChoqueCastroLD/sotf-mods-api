/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_List_YoursInputs */

const en_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`List your server`)
};

const es_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Publica tu servidor`)
};

const de_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Deinen Server eintragen`)
};

const fr_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ajouter votre serveur`)
};

const it_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aggiungi il tuo server`)
};

const nl_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zet je server erbij`)
};

const pl_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dodaj swój serwer`)
};

const pt_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adicione seu servidor`)
};

const ru_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Добавить свой сервер`)
};

const sv_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg till din server`)
};

const tr_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucunu ekle`)
};

const zh_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`添加你的服务器`)
};

const ja_servers_list_yours = /** @type {(inputs: Servers_List_YoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーを掲載する`)
};

/**
* | output |
* | --- |
* | "List your server" |
*
* @param {Servers_List_YoursInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_list_yours = /** @type {((inputs?: Servers_List_YoursInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_List_YoursInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_list_yours(inputs)
	if (locale === "de") return de_servers_list_yours(inputs)
	if (locale === "fr") return fr_servers_list_yours(inputs)
	if (locale === "it") return it_servers_list_yours(inputs)
	if (locale === "nl") return nl_servers_list_yours(inputs)
	if (locale === "pl") return pl_servers_list_yours(inputs)
	if (locale === "pt") return pt_servers_list_yours(inputs)
	if (locale === "ru") return ru_servers_list_yours(inputs)
	if (locale === "sv") return sv_servers_list_yours(inputs)
	if (locale === "tr") return tr_servers_list_yours(inputs)
	if (locale === "zh") return zh_servers_list_yours(inputs)
	if (locale === "ja") return ja_servers_list_yours(inputs)
	return en_servers_list_yours(inputs)
});
