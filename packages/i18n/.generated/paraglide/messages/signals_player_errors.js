/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ mod: NonNullable<unknown>, players: NonNullable<unknown> }} Signals_Player_ErrorsInputs */

const en_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} fails for ${i?.players} players using SotF Mods Launcher. See the errors.`)
};

const es_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} falla a ${i?.players} jugadores que usan SotF Mods Launcher. Mira los errores.`)
};

const de_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} macht bei ${i?.players} Spielern mit SotF Mods Launcher Probleme. Sieh dir die Fehler an.`)
};

const fr_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} échoue chez ${i?.players} joueurs avec SotF Mods Launcher. Voir les erreurs.`)
};

const it_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} dà errori a ${i?.players} giocatori con SotF Mods Launcher. Guarda gli errori.`)
};

const nl_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} geeft fouten bij ${i?.players} spelers met SotF Mods Launcher. Bekijk de fouten.`)
};

const pl_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} nie działa poprawnie u ${i?.players} graczy z SotF Mods Launcher. Zobacz błędy.`)
};

const pt_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} falha para ${i?.players} jogadores que usam o SotF Mods Launcher. Veja os erros.`)
};

const ru_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} даёт ошибки у ${i?.players} игроков с SotF Mods Launcher. Посмотрите ошибки.`)
};

const sv_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} ger fel för ${i?.players} spelare med SotF Mods Launcher. Se felen.`)
};

const tr_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod}, SotF Mods Launcher kullanan ${i?.players} oyuncuda hata veriyor. Hatalara bak.`)
};

const zh_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} 在 ${i?.players} 名使用 SotF Mods Launcher 的玩家处出错。查看错误。`)
};

const ja_signals_player_errors = /** @type {(inputs: Signals_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} が SotF Mods Launcher の ${i?.players} 人で失敗しています。エラーを確認してください。`)
};

/**
* | output |
* | --- |
* | "{mod} fails for {players} players using SotF Mods Launcher. See the errors." |
*
* @param {Signals_Player_ErrorsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const signals_player_errors = /** @type {((inputs: Signals_Player_ErrorsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Signals_Player_ErrorsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_signals_player_errors(inputs)
	if (locale === "de") return de_signals_player_errors(inputs)
	if (locale === "fr") return fr_signals_player_errors(inputs)
	if (locale === "it") return it_signals_player_errors(inputs)
	if (locale === "nl") return nl_signals_player_errors(inputs)
	if (locale === "pl") return pl_signals_player_errors(inputs)
	if (locale === "pt") return pt_signals_player_errors(inputs)
	if (locale === "ru") return ru_signals_player_errors(inputs)
	if (locale === "sv") return sv_signals_player_errors(inputs)
	if (locale === "tr") return tr_signals_player_errors(inputs)
	if (locale === "zh") return zh_signals_player_errors(inputs)
	if (locale === "ja") return ja_signals_player_errors(inputs)
	return en_signals_player_errors(inputs)
});
