/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ version: NonNullable<unknown> }} Servers_Game_VersionInputs */

const en_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Game build ${i?.version}`)
};

const es_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versión del juego ${i?.version}`)
};

const de_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spielversion ${i?.version}`)
};

const fr_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Version du jeu ${i?.version}`)
};

const it_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versione del gioco ${i?.version}`)
};

const nl_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Gameversie ${i?.version}`)
};

const pl_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Wersja gry ${i?.version}`)
};

const pt_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versão do jogo ${i?.version}`)
};

const ru_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сборка игры ${i?.version}`)
};

const sv_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spelversion ${i?.version}`)
};

const tr_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Oyun sürümü ${i?.version}`)
};

const zh_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`游戏版本 ${i?.version}`)
};

const ja_servers_game_version = /** @type {(inputs: Servers_Game_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`ゲームビルド ${i?.version}`)
};

/**
* | output |
* | --- |
* | "Game build {version}" |
*
* @param {Servers_Game_VersionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_game_version = /** @type {((inputs: Servers_Game_VersionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Game_VersionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_game_version(inputs)
	if (locale === "de") return de_servers_game_version(inputs)
	if (locale === "fr") return fr_servers_game_version(inputs)
	if (locale === "it") return it_servers_game_version(inputs)
	if (locale === "nl") return nl_servers_game_version(inputs)
	if (locale === "pl") return pl_servers_game_version(inputs)
	if (locale === "pt") return pt_servers_game_version(inputs)
	if (locale === "ru") return ru_servers_game_version(inputs)
	if (locale === "sv") return sv_servers_game_version(inputs)
	if (locale === "tr") return tr_servers_game_version(inputs)
	if (locale === "zh") return zh_servers_game_version(inputs)
	if (locale === "ja") return ja_servers_game_version(inputs)
	return en_servers_game_version(inputs)
});
