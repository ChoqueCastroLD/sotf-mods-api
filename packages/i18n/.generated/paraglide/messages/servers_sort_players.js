/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Sort_PlayersInputs */

const en_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Most players`)
};

const es_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Más jugadores`)
};

const de_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meiste Spieler`)
};

const fr_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le plus de joueurs`)
};

const it_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Più giocatori`)
};

const nl_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meeste spelers`)
};

const pl_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Najwięcej graczy`)
};

const pt_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mais jogadores`)
};

const ru_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Больше игроков`)
};

const sv_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flest spelare`)
};

const tr_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En çok oyuncu`)
};

const zh_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`玩家最多`)
};

const ja_servers_sort_players = /** @type {(inputs: Servers_Sort_PlayersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイヤー数順`)
};

/**
* | output |
* | --- |
* | "Most players" |
*
* @param {Servers_Sort_PlayersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_sort_players = /** @type {((inputs?: Servers_Sort_PlayersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Sort_PlayersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_sort_players(inputs)
	if (locale === "de") return de_servers_sort_players(inputs)
	if (locale === "fr") return fr_servers_sort_players(inputs)
	if (locale === "it") return it_servers_sort_players(inputs)
	if (locale === "nl") return nl_servers_sort_players(inputs)
	if (locale === "pl") return pl_servers_sort_players(inputs)
	if (locale === "pt") return pt_servers_sort_players(inputs)
	if (locale === "ru") return ru_servers_sort_players(inputs)
	if (locale === "sv") return sv_servers_sort_players(inputs)
	if (locale === "tr") return tr_servers_sort_players(inputs)
	if (locale === "zh") return zh_servers_sort_players(inputs)
	if (locale === "ja") return ja_servers_sort_players(inputs)
	return en_servers_sort_players(inputs)
});
