/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Col_PlayersInputs */

const en_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Players`)
};

const es_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jugadores`)
};

const de_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spieler`)
};

const fr_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Joueurs`)
};

const it_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Giocatori`)
};

const nl_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelers`)
};

const pl_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gracze`)
};

const pt_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jogadores`)
};

const ru_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игроки`)
};

const sv_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelare`)
};

const tr_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oyuncular`)
};

const zh_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`玩家`)
};

const ja_admin_servers_col_players = /** @type {(inputs: Admin_Servers_Col_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイヤー`)
};

/**
* | output |
* | --- |
* | "Players" |
*
* @param {Admin_Servers_Col_PlayersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_col_players = /** @type {((inputs?: Admin_Servers_Col_PlayersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Col_PlayersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_col_players(inputs)
	if (locale === "de") return de_admin_servers_col_players(inputs)
	if (locale === "fr") return fr_admin_servers_col_players(inputs)
	if (locale === "it") return it_admin_servers_col_players(inputs)
	if (locale === "nl") return nl_admin_servers_col_players(inputs)
	if (locale === "pl") return pl_admin_servers_col_players(inputs)
	if (locale === "pt") return pt_admin_servers_col_players(inputs)
	if (locale === "ru") return ru_admin_servers_col_players(inputs)
	if (locale === "sv") return sv_admin_servers_col_players(inputs)
	if (locale === "tr") return tr_admin_servers_col_players(inputs)
	if (locale === "zh") return zh_admin_servers_col_players(inputs)
	if (locale === "ja") return ja_admin_servers_col_players(inputs)
	return en_admin_servers_col_players(inputs)
});
