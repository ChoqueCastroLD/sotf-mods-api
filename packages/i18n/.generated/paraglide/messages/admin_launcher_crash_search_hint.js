/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Crash_Search_HintInputs */

const en_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Paste the SML code a player shared to see the full report and its logs.`)
};

const es_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pega el código SML que compartió un jugador para ver el informe completo y sus registros.`)
};

const de_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Füge den SML-Code ein, den ein Spieler geteilt hat, um den vollständigen Bericht und seine Logs zu sehen.`)
};

const fr_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Collez le code SML partagé par un joueur pour voir le rapport complet et ses journaux.`)
};

const it_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Incolla il codice SML condiviso da un giocatore per vedere il report completo e i suoi log.`)
};

const nl_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plak de SML-code die een speler heeft gedeeld om het volledige rapport en de logs te zien.`)
};

const pl_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wklej kod SML udostępniony przez gracza, aby zobaczyć pełny raport i jego logi.`)
};

const pt_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cole o código SML que um jogador compartilhou para ver o relatório completo e seus logs.`)
};

const ru_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставьте код SML, которым поделился игрок, чтобы увидеть полный отчёт и его логи.`)
};

const sv_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in SML-koden som en spelare delat för att se hela rapporten och dess loggar.`)
};

const tr_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tam raporu ve günlüklerini görmek için bir oyuncunun paylaştığı SML kodunu yapıştır.`)
};

const zh_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`粘贴玩家分享的 SML 代码，即可查看完整报告及其日志。`)
};

const ja_admin_launcher_crash_search_hint = /** @type {(inputs: Admin_Launcher_Crash_Search_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイヤーが共有した SML コードを貼り付けると、レポート全体とログを確認できます。`)
};

/**
* | output |
* | --- |
* | "Paste the SML code a player shared to see the full report and its logs." |
*
* @param {Admin_Launcher_Crash_Search_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_crash_search_hint = /** @type {((inputs?: Admin_Launcher_Crash_Search_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_Search_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_crash_search_hint(inputs)
	if (locale === "de") return de_admin_launcher_crash_search_hint(inputs)
	if (locale === "fr") return fr_admin_launcher_crash_search_hint(inputs)
	if (locale === "it") return it_admin_launcher_crash_search_hint(inputs)
	if (locale === "nl") return nl_admin_launcher_crash_search_hint(inputs)
	if (locale === "pl") return pl_admin_launcher_crash_search_hint(inputs)
	if (locale === "pt") return pt_admin_launcher_crash_search_hint(inputs)
	if (locale === "ru") return ru_admin_launcher_crash_search_hint(inputs)
	if (locale === "sv") return sv_admin_launcher_crash_search_hint(inputs)
	if (locale === "tr") return tr_admin_launcher_crash_search_hint(inputs)
	if (locale === "zh") return zh_admin_launcher_crash_search_hint(inputs)
	if (locale === "ja") return ja_admin_launcher_crash_search_hint(inputs)
	return en_admin_launcher_crash_search_hint(inputs)
});
