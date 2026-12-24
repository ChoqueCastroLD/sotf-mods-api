/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ mod: NonNullable<unknown> }} Emails_Notify_Item_Player_ErrorsInputs */

const en_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} fails for several players. See the errors.`)
};

const es_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} falla a varios jugadores. Mira los errores.`)
};

const de_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} macht bei mehreren Spielern Probleme. Sieh dir die Fehler an.`)
};

const fr_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} échoue chez plusieurs joueurs. Voir les erreurs.`)
};

const it_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} dà errori a diversi giocatori. Guarda gli errori.`)
};

const nl_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} geeft fouten bij meerdere spelers. Bekijk de fouten.`)
};

const pl_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} nie działa poprawnie u kilku graczy. Zobacz błędy.`)
};

const pt_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} falha para vários jogadores. Veja os erros.`)
};

const ru_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} даёт ошибки у нескольких игроков. Посмотрите ошибки.`)
};

const sv_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} ger fel för flera spelare. Se felen.`)
};

const tr_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} birkaç oyuncuda hata veriyor. Hatalara bak.`)
};

const zh_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} 在多名玩家处出错。查看错误。`)
};

const ja_emails_notify_item_player_errors = /** @type {(inputs: Emails_Notify_Item_Player_ErrorsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.mod} が複数のプレイヤーで失敗しています。エラーを確認してください。`)
};

/**
* | output |
* | --- |
* | "{mod} fails for several players. See the errors." |
*
* @param {Emails_Notify_Item_Player_ErrorsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const emails_notify_item_player_errors = /** @type {((inputs: Emails_Notify_Item_Player_ErrorsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Emails_Notify_Item_Player_ErrorsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_emails_notify_item_player_errors(inputs)
	if (locale === "de") return de_emails_notify_item_player_errors(inputs)
	if (locale === "fr") return fr_emails_notify_item_player_errors(inputs)
	if (locale === "it") return it_emails_notify_item_player_errors(inputs)
	if (locale === "nl") return nl_emails_notify_item_player_errors(inputs)
	if (locale === "pl") return pl_emails_notify_item_player_errors(inputs)
	if (locale === "pt") return pt_emails_notify_item_player_errors(inputs)
	if (locale === "ru") return ru_emails_notify_item_player_errors(inputs)
	if (locale === "sv") return sv_emails_notify_item_player_errors(inputs)
	if (locale === "tr") return tr_emails_notify_item_player_errors(inputs)
	if (locale === "zh") return zh_emails_notify_item_player_errors(inputs)
	if (locale === "ja") return ja_emails_notify_item_player_errors(inputs)
	return en_emails_notify_item_player_errors(inputs)
});
