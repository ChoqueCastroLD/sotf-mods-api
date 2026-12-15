/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Kind_LobbyInputs */

const en_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hosted by a player`)
};

const es_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alojado por un jugador`)
};

const de_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Von einem Spieler gehostet`)
};

const fr_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hébergé par un joueur`)
};

const it_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ospitato da un giocatore`)
};

const nl_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gehost door een speler`)
};

const pl_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hostowany przez gracza`)
};

const pt_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hospedado por um jogador`)
};

const ru_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Размещён игроком`)
};

const sv_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Värdas av en spelare`)
};

const tr_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir oyuncu barındırıyor`)
};

const zh_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`玩家主机`)
};

const ja_servers_kind_lobby = /** @type {(inputs: Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイヤーがホスト`)
};

/**
* | output |
* | --- |
* | "Hosted by a player" |
*
* @param {Servers_Kind_LobbyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_kind_lobby = /** @type {((inputs?: Servers_Kind_LobbyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Kind_LobbyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_kind_lobby(inputs)
	if (locale === "de") return de_servers_kind_lobby(inputs)
	if (locale === "fr") return fr_servers_kind_lobby(inputs)
	if (locale === "it") return it_servers_kind_lobby(inputs)
	if (locale === "nl") return nl_servers_kind_lobby(inputs)
	if (locale === "pl") return pl_servers_kind_lobby(inputs)
	if (locale === "pt") return pt_servers_kind_lobby(inputs)
	if (locale === "ru") return ru_servers_kind_lobby(inputs)
	if (locale === "sv") return sv_servers_kind_lobby(inputs)
	if (locale === "tr") return tr_servers_kind_lobby(inputs)
	if (locale === "zh") return zh_servers_kind_lobby(inputs)
	if (locale === "ja") return ja_servers_kind_lobby(inputs)
	return en_servers_kind_lobby(inputs)
});
