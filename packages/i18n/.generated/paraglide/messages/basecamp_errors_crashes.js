/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Basecamp_Errors_CrashesInputs */

const en_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Game closed: ${i?.count}`)
};

const es_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Se cerró el juego: ${i?.count}`)
};

const de_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spiel abgestürzt: ${i?.count}`)
};

const fr_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Jeu fermé : ${i?.count}`)
};

const it_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Gioco chiuso: ${i?.count}`)
};

const nl_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spel afgesloten: ${i?.count}`)
};

const pl_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Gra się zamknęła: ${i?.count}`)
};

const pt_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Jogo fechado: ${i?.count}`)
};

const ru_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Игра закрылась: ${i?.count}`)
};

const sv_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spelet stängdes: ${i?.count}`)
};

const tr_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Oyun kapandı: ${i?.count}`)
};

const zh_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`游戏崩溃：${i?.count}`)
};

const ja_basecamp_errors_crashes = /** @type {(inputs: Basecamp_Errors_CrashesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`ゲーム終了：${i?.count}`)
};

/**
* | output |
* | --- |
* | "Game closed: {count}" |
*
* @param {Basecamp_Errors_CrashesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_crashes = /** @type {((inputs: Basecamp_Errors_CrashesInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_CrashesInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_crashes(inputs)
	if (locale === "de") return de_basecamp_errors_crashes(inputs)
	if (locale === "fr") return fr_basecamp_errors_crashes(inputs)
	if (locale === "it") return it_basecamp_errors_crashes(inputs)
	if (locale === "nl") return nl_basecamp_errors_crashes(inputs)
	if (locale === "pl") return pl_basecamp_errors_crashes(inputs)
	if (locale === "pt") return pt_basecamp_errors_crashes(inputs)
	if (locale === "ru") return ru_basecamp_errors_crashes(inputs)
	if (locale === "sv") return sv_basecamp_errors_crashes(inputs)
	if (locale === "tr") return tr_basecamp_errors_crashes(inputs)
	if (locale === "zh") return zh_basecamp_errors_crashes(inputs)
	if (locale === "ja") return ja_basecamp_errors_crashes(inputs)
	return en_basecamp_errors_crashes(inputs)
});
