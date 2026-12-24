/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ affected: NonNullable<unknown>, players: NonNullable<unknown> }} Basecamp_Errors_SummaryInputs */

const en_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} of ${i?.players} players had an error from this mod.`)
};

const es_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} de ${i?.players} jugadores tuvieron un error de este mod.`)
};

const de_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} von ${i?.players} Spielern hatten einen Fehler durch diesen Mod.`)
};

const fr_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} joueurs sur ${i?.players} ont eu une erreur de ce mod.`)
};

const it_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} giocatori su ${i?.players} hanno avuto un errore da questa mod.`)
};

const nl_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} van de ${i?.players} spelers kregen een fout door deze mod.`)
};

const pl_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} z ${i?.players} graczy miało błąd z tego moda.`)
};

const pt_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} de ${i?.players} jogadores tiveram um erro deste mod.`)
};

const ru_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`У ${i?.affected} из ${i?.players} игроков была ошибка этого мода.`)
};

const sv_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} av ${i?.players} spelare fick ett fel från modden.`)
};

const tr_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.players} oyuncunun ${i?.affected} tanesi bu moddan hata aldı.`)
};

const zh_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.players} 名玩家中有 ${i?.affected} 名遇到该模组的错误。`)
};

const ja_basecamp_errors_summary = /** @type {(inputs: Basecamp_Errors_SummaryInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.players} 人中 ${i?.affected} 人にこの MOD のエラーが出ました。`)
};

/**
* | output |
* | --- |
* | "{affected} of {players} players had an error from this mod." |
*
* @param {Basecamp_Errors_SummaryInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_summary = /** @type {((inputs: Basecamp_Errors_SummaryInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_SummaryInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_summary(inputs)
	if (locale === "de") return de_basecamp_errors_summary(inputs)
	if (locale === "fr") return fr_basecamp_errors_summary(inputs)
	if (locale === "it") return it_basecamp_errors_summary(inputs)
	if (locale === "nl") return nl_basecamp_errors_summary(inputs)
	if (locale === "pl") return pl_basecamp_errors_summary(inputs)
	if (locale === "pt") return pt_basecamp_errors_summary(inputs)
	if (locale === "ru") return ru_basecamp_errors_summary(inputs)
	if (locale === "sv") return sv_basecamp_errors_summary(inputs)
	if (locale === "tr") return tr_basecamp_errors_summary(inputs)
	if (locale === "zh") return zh_basecamp_errors_summary(inputs)
	if (locale === "ja") return ja_basecamp_errors_summary(inputs)
	return en_basecamp_errors_summary(inputs)
});
