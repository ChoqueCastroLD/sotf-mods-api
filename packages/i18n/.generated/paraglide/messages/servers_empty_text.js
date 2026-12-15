/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Empty_TextInputs */

const en_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server owners can list theirs with the Server Listing mod. The list refreshes every minute.`)
};

const es_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Los dueños de servidores pueden publicar el suyo con el mod Server Listing. La lista se actualiza cada minuto.`)
};

const de_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverbetreiber können ihren Server mit dem Mod Server Listing eintragen. Die Liste wird jede Minute aktualisiert.`)
};

const fr_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les propriétaires de serveurs peuvent ajouter le leur avec le mod Server Listing. La liste est actualisée chaque minute.`)
};

const it_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chi gestisce un server può aggiungerlo con la mod Server Listing. L’elenco si aggiorna ogni minuto.`)
};

const nl_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servereigenaren kunnen hun server toevoegen met de mod Server Listing. De lijst wordt elke minuut ververst.`)
};

const pl_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Właściciele serwerów mogą dodać swój serwer za pomocą moda Server Listing. Lista odświeża się co minutę.`)
};

const pt_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Donos de servidores podem listar o seu com o mod Server Listing. A lista é atualizada a cada minuto.`)
};

const ru_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Владельцы серверов могут добавить свой сервер с помощью мода Server Listing. Список обновляется каждую минуту.`)
};

const sv_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serverägare kan lista sin server med modden Server Listing. Listan uppdateras varje minut.`)
};

const tr_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucu sahipleri Server Listing modu ile sunucularını listeleyebilir. Liste her dakika yenilenir.`)
};

const zh_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器主可以通过 Server Listing 模组将服务器加入列表。列表每分钟刷新一次。`)
};

const ja_servers_empty_text = /** @type {(inputs: Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーの管理者は Server Listing Mod を使ってサーバーを掲載できます。リストは 1 分ごとに更新されます。`)
};

/**
* | output |
* | --- |
* | "Server owners can list theirs with the Server Listing mod. The list refreshes every minute." |
*
* @param {Servers_Empty_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_empty_text = /** @type {((inputs?: Servers_Empty_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Empty_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_empty_text(inputs)
	if (locale === "de") return de_servers_empty_text(inputs)
	if (locale === "fr") return fr_servers_empty_text(inputs)
	if (locale === "it") return it_servers_empty_text(inputs)
	if (locale === "nl") return nl_servers_empty_text(inputs)
	if (locale === "pl") return pl_servers_empty_text(inputs)
	if (locale === "pt") return pt_servers_empty_text(inputs)
	if (locale === "ru") return ru_servers_empty_text(inputs)
	if (locale === "sv") return sv_servers_empty_text(inputs)
	if (locale === "tr") return tr_servers_empty_text(inputs)
	if (locale === "zh") return zh_servers_empty_text(inputs)
	if (locale === "ja") return ja_servers_empty_text(inputs)
	return en_servers_empty_text(inputs)
});
