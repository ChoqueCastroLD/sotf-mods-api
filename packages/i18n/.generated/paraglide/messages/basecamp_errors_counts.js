/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ players: NonNullable<unknown>, reports: NonNullable<unknown> }} Basecamp_Errors_CountsInputs */

const en_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Players: ${i?.players} · Reports: ${i?.reports}`)
};

const es_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Jugadores: ${i?.players} · Reportes: ${i?.reports}`)
};

const de_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spieler: ${i?.players} · Berichte: ${i?.reports}`)
};

const fr_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Joueurs : ${i?.players} · Rapports : ${i?.reports}`)
};

const it_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Giocatori: ${i?.players} · Segnalazioni: ${i?.reports}`)
};

const nl_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spelers: ${i?.players} · Meldingen: ${i?.reports}`)
};

const pl_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Gracze: ${i?.players} · Zgłoszenia: ${i?.reports}`)
};

const pt_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Jogadores: ${i?.players} · Relatórios: ${i?.reports}`)
};

const ru_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Игроки: ${i?.players} · Отчёты: ${i?.reports}`)
};

const sv_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spelare: ${i?.players} · Rapporter: ${i?.reports}`)
};

const tr_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Oyuncu: ${i?.players} · Rapor: ${i?.reports}`)
};

const zh_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`玩家：${i?.players} · 报告：${i?.reports}`)
};

const ja_basecamp_errors_counts = /** @type {(inputs: Basecamp_Errors_CountsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`プレイヤー：${i?.players} · レポート：${i?.reports}`)
};

/**
* | output |
* | --- |
* | "Players: {players} · Reports: {reports}" |
*
* @param {Basecamp_Errors_CountsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_counts = /** @type {((inputs: Basecamp_Errors_CountsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_CountsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_counts(inputs)
	if (locale === "de") return de_basecamp_errors_counts(inputs)
	if (locale === "fr") return fr_basecamp_errors_counts(inputs)
	if (locale === "it") return it_basecamp_errors_counts(inputs)
	if (locale === "nl") return nl_basecamp_errors_counts(inputs)
	if (locale === "pl") return pl_basecamp_errors_counts(inputs)
	if (locale === "pt") return pt_basecamp_errors_counts(inputs)
	if (locale === "ru") return ru_basecamp_errors_counts(inputs)
	if (locale === "sv") return sv_basecamp_errors_counts(inputs)
	if (locale === "tr") return tr_basecamp_errors_counts(inputs)
	if (locale === "zh") return zh_basecamp_errors_counts(inputs)
	if (locale === "ja") return ja_basecamp_errors_counts(inputs)
	return en_basecamp_errors_counts(inputs)
});
