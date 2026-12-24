/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Errors_None_TitleInputs */

const en_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No launcher players yet`)
};

const es_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aún no hay jugadores del launcher`)
};

const de_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noch keine Launcher-Spieler`)
};

const fr_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pas encore de joueurs du launcher`)
};

const it_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ancora nessun giocatore dal launcher`)
};

const nl_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nog geen launcherspelers`)
};

const pl_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jeszcze brak graczy z launchera`)
};

const pt_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ainda não há jogadores do launcher`)
};

const ru_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игроков из лаунчера пока нет`)
};

const sv_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga launcherspelare ännu`)
};

const tr_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Henüz launcher oyuncusu yok`)
};

const zh_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`暂无启动器玩家`)
};

const ja_basecamp_errors_none_title = /** @type {(inputs: Basecamp_Errors_None_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`まだランチャーのプレイヤーはいません`)
};

/**
* | output |
* | --- |
* | "No launcher players yet" |
*
* @param {Basecamp_Errors_None_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_none_title = /** @type {((inputs?: Basecamp_Errors_None_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_None_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_none_title(inputs)
	if (locale === "de") return de_basecamp_errors_none_title(inputs)
	if (locale === "fr") return fr_basecamp_errors_none_title(inputs)
	if (locale === "it") return it_basecamp_errors_none_title(inputs)
	if (locale === "nl") return nl_basecamp_errors_none_title(inputs)
	if (locale === "pl") return pl_basecamp_errors_none_title(inputs)
	if (locale === "pt") return pt_basecamp_errors_none_title(inputs)
	if (locale === "ru") return ru_basecamp_errors_none_title(inputs)
	if (locale === "sv") return sv_basecamp_errors_none_title(inputs)
	if (locale === "tr") return tr_basecamp_errors_none_title(inputs)
	if (locale === "zh") return zh_basecamp_errors_none_title(inputs)
	if (locale === "ja") return ja_basecamp_errors_none_title(inputs)
	return en_basecamp_errors_none_title(inputs)
});
