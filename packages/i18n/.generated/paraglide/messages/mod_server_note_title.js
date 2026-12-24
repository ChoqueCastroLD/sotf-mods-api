/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Mod_Server_Note_TitleInputs */

const en_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`For the host or server.`)
};

const es_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Para el anfitrión o el servidor.`)
};

const de_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Für den Host oder Server.`)
};

const fr_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pour l’hôte ou le serveur.`)
};

const it_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Per l’host o il server.`)
};

const nl_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Voor de host of server.`)
};

const pl_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dla hosta lub serwera.`)
};

const pt_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Para o anfitrião ou servidor.`)
};

const ru_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Для хоста или сервера.`)
};

const sv_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`För värden eller servern.`)
};

const tr_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oyunu kuran veya sunucu için.`)
};

const zh_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`供房主或服务器使用。`)
};

const ja_mod_server_note_title = /** @type {(inputs: Mod_Server_Note_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ホストまたはサーバー用です。`)
};

/**
* | output |
* | --- |
* | "For the host or server." |
*
* @param {Mod_Server_Note_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_server_note_title = /** @type {((inputs?: Mod_Server_Note_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Server_Note_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_server_note_title(inputs)
	if (locale === "de") return de_mod_server_note_title(inputs)
	if (locale === "fr") return fr_mod_server_note_title(inputs)
	if (locale === "it") return it_mod_server_note_title(inputs)
	if (locale === "nl") return nl_mod_server_note_title(inputs)
	if (locale === "pl") return pl_mod_server_note_title(inputs)
	if (locale === "pt") return pt_mod_server_note_title(inputs)
	if (locale === "ru") return ru_mod_server_note_title(inputs)
	if (locale === "sv") return sv_mod_server_note_title(inputs)
	if (locale === "tr") return tr_mod_server_note_title(inputs)
	if (locale === "zh") return zh_mod_server_note_title(inputs)
	if (locale === "ja") return ja_mod_server_note_title(inputs)
	return en_mod_server_note_title(inputs)
});
