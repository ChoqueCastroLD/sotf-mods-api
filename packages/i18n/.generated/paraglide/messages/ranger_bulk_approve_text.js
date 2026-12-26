/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ranger_Bulk_Approve_TextInputs */

const en_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`They are published now, their authors and followers are notified and each one is logged.`)
};

const es_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Se publican ahora, se avisa a sus autores y seguidores y cada uno queda registrado.`)
};

const de_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sie werden jetzt veröffentlicht, Autoren und Follower werden benachrichtigt und jeder Eintrag wird protokolliert.`)
};

const fr_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ils sont publiés maintenant, leurs auteurs et abonnés sont prévenus et chacun est consigné.`)
};

const it_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vengono pubblicati ora, autori e follower ricevono una notifica e ogni decisione viene registrata.`)
};

const nl_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ze worden nu gepubliceerd, makers en volgers krijgen een melding en elk item wordt vastgelegd.`)
};

const pl_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zostaną teraz opublikowane, autorzy i obserwujący dostaną powiadomienie, a każda decyzja trafi do dziennika.`)
};

const pt_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eles são publicados agora, os autores e seguidores são avisados e cada um fica registrado.`)
};

const ru_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Они будут опубликованы сейчас, авторы и подписчики получат уведомления, каждое решение попадёт в журнал.`)
};

const sv_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De publiceras nu, skapare och följare får en avisering och varje beslut loggas.`)
};

const tr_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şimdi yayınlanırlar, yazarları ve takipçileri bilgilendirilir ve her biri kaydedilir.`)
};

const zh_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`它们将立即发布，作者和关注者会收到通知，每项操作都会被记录。`)
};

const ja_ranger_bulk_approve_text = /** @type {(inputs: Ranger_Bulk_Approve_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すぐに公開され、作者とフォロワーに通知され、それぞれ記録されます。`)
};

/**
* | output |
* | --- |
* | "They are published now, their authors and followers are notified and each one is logged." |
*
* @param {Ranger_Bulk_Approve_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_bulk_approve_text = /** @type {((inputs?: Ranger_Bulk_Approve_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_Approve_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_bulk_approve_text(inputs)
	if (locale === "de") return de_ranger_bulk_approve_text(inputs)
	if (locale === "fr") return fr_ranger_bulk_approve_text(inputs)
	if (locale === "it") return it_ranger_bulk_approve_text(inputs)
	if (locale === "nl") return nl_ranger_bulk_approve_text(inputs)
	if (locale === "pl") return pl_ranger_bulk_approve_text(inputs)
	if (locale === "pt") return pt_ranger_bulk_approve_text(inputs)
	if (locale === "ru") return ru_ranger_bulk_approve_text(inputs)
	if (locale === "sv") return sv_ranger_bulk_approve_text(inputs)
	if (locale === "tr") return tr_ranger_bulk_approve_text(inputs)
	if (locale === "zh") return zh_ranger_bulk_approve_text(inputs)
	if (locale === "ja") return ja_ranger_bulk_approve_text(inputs)
	return en_ranger_bulk_approve_text(inputs)
});
