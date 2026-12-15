/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Vote_ErrorInputs */

const en_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not save your vote`)
};

const es_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudo guardar tu voto`)
};

const de_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Deine Stimme konnte nicht gespeichert werden`)
};

const fr_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible d’enregistrer votre vote`)
};

const it_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile salvare il tuo voto`)
};

const nl_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Je stem kon niet worden opgeslagen`)
};

const pl_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się zapisać głosu`)
};

const pt_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível salvar seu voto`)
};

const ru_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось сохранить ваш голос`)
};

const sv_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att spara din röst`)
};

const tr_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oyun kaydedilemedi`)
};

const zh_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法保存你的投票`)
};

const ja_servers_vote_error = /** @type {(inputs: Servers_Vote_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`投票を保存できませんでした`)
};

/**
* | output |
* | --- |
* | "Could not save your vote" |
*
* @param {Servers_Vote_ErrorInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_vote_error = /** @type {((inputs?: Servers_Vote_ErrorInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Vote_ErrorInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_vote_error(inputs)
	if (locale === "de") return de_servers_vote_error(inputs)
	if (locale === "fr") return fr_servers_vote_error(inputs)
	if (locale === "it") return it_servers_vote_error(inputs)
	if (locale === "nl") return nl_servers_vote_error(inputs)
	if (locale === "pl") return pl_servers_vote_error(inputs)
	if (locale === "pt") return pt_servers_vote_error(inputs)
	if (locale === "ru") return ru_servers_vote_error(inputs)
	if (locale === "sv") return sv_servers_vote_error(inputs)
	if (locale === "tr") return tr_servers_vote_error(inputs)
	if (locale === "zh") return zh_servers_vote_error(inputs)
	if (locale === "ja") return ja_servers_vote_error(inputs)
	return en_servers_vote_error(inputs)
});
