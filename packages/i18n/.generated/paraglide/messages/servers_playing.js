/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ names: NonNullable<unknown> }} Servers_PlayingInputs */

const en_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Playing now: ${i?.names}`)
};

const es_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Jugando ahora: ${i?.names}`)
};

const de_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spielt gerade: ${i?.names}`)
};

const fr_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`En jeu : ${i?.names}`)
};

const it_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`In gioco ora: ${i?.names}`)
};

const nl_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Speelt nu: ${i?.names}`)
};

const pl_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Teraz grają: ${i?.names}`)
};

const pt_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Jogando agora: ${i?.names}`)
};

const ru_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Сейчас играют: ${i?.names}`)
};

const sv_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spelar nu: ${i?.names}`)
};

const tr_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Şu anda oynayanlar: ${i?.names}`)
};

const zh_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`正在游戏：${i?.names}`)
};

const ja_servers_playing = /** @type {(inputs: Servers_PlayingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`プレイ中: ${i?.names}`)
};

/**
* | output |
* | --- |
* | "Playing now: {names}" |
*
* @param {Servers_PlayingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_playing = /** @type {((inputs: Servers_PlayingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_PlayingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_playing(inputs)
	if (locale === "de") return de_servers_playing(inputs)
	if (locale === "fr") return fr_servers_playing(inputs)
	if (locale === "it") return it_servers_playing(inputs)
	if (locale === "nl") return nl_servers_playing(inputs)
	if (locale === "pl") return pl_servers_playing(inputs)
	if (locale === "pt") return pt_servers_playing(inputs)
	if (locale === "ru") return ru_servers_playing(inputs)
	if (locale === "sv") return sv_servers_playing(inputs)
	if (locale === "tr") return tr_servers_playing(inputs)
	if (locale === "zh") return zh_servers_playing(inputs)
	if (locale === "ja") return ja_servers_playing(inputs)
	return en_servers_playing(inputs)
});
