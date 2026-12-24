/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Failing_AffectedInputs */

const en_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Players with errors`)
};

const es_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jugadores con errores`)
};

const de_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spieler mit Fehlern`)
};

const fr_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Joueurs avec erreurs`)
};

const it_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Giocatori con errori`)
};

const nl_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelers met fouten`)
};

const pl_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gracze z błędami`)
};

const pt_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jogadores com erros`)
};

const ru_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игроки с ошибками`)
};

const sv_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelare med fel`)
};

const tr_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hata alan oyuncular`)
};

const zh_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`出错玩家`)
};

const ja_admin_launcher_failing_affected = /** @type {(inputs: Admin_Launcher_Failing_AffectedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`エラーのあるプレイヤー`)
};

/**
* | output |
* | --- |
* | "Players with errors" |
*
* @param {Admin_Launcher_Failing_AffectedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_failing_affected = /** @type {((inputs?: Admin_Launcher_Failing_AffectedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_AffectedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_failing_affected(inputs)
	if (locale === "de") return de_admin_launcher_failing_affected(inputs)
	if (locale === "fr") return fr_admin_launcher_failing_affected(inputs)
	if (locale === "it") return it_admin_launcher_failing_affected(inputs)
	if (locale === "nl") return nl_admin_launcher_failing_affected(inputs)
	if (locale === "pl") return pl_admin_launcher_failing_affected(inputs)
	if (locale === "pt") return pt_admin_launcher_failing_affected(inputs)
	if (locale === "ru") return ru_admin_launcher_failing_affected(inputs)
	if (locale === "sv") return sv_admin_launcher_failing_affected(inputs)
	if (locale === "tr") return tr_admin_launcher_failing_affected(inputs)
	if (locale === "zh") return zh_admin_launcher_failing_affected(inputs)
	if (locale === "ja") return ja_admin_launcher_failing_affected(inputs)
	return en_admin_launcher_failing_affected(inputs)
});
