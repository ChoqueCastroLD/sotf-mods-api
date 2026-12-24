/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Mod_Server_Note_TextInputs */

const en_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`If you only join other people’s games, you don’t need it.`)
};

const es_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Si solo entras en partidas de otros, no lo necesitas.`)
};

const de_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wenn du nur bei anderen mitspielst, brauchst du ihn nicht.`)
};

const fr_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Si vous rejoignez seulement les parties des autres, vous n’en avez pas besoin.`)
};

const it_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Se entri solo nelle partite degli altri, non ti serve.`)
};

const nl_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Als je alleen met anderen meespeelt, heb je het niet nodig.`)
};

const pl_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jeśli tylko dołączasz do cudzych gier, nie potrzebujesz go.`)
};

const pt_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Se você só entra nas partidas de outros, não precisa dele.`)
};

const ru_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Если вы только подключаетесь к чужим играм, он вам не нужен.`)
};

const sv_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om du bara går med i andras spel behöver du den inte.`)
};

const tr_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yalnızca başkalarının oyunlarına katılıyorsan gerekmez.`)
};

const zh_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`如果你只是加入别人的游戏，则无需安装。`)
};

const ja_mod_server_note_text = /** @type {(inputs: Mod_Server_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ほかの人のゲームに参加するだけなら不要です。`)
};

/**
* | output |
* | --- |
* | "If you only join other people’s games, you don’t need it." |
*
* @param {Mod_Server_Note_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_server_note_text = /** @type {((inputs?: Mod_Server_Note_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Server_Note_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_server_note_text(inputs)
	if (locale === "de") return de_mod_server_note_text(inputs)
	if (locale === "fr") return fr_mod_server_note_text(inputs)
	if (locale === "it") return it_mod_server_note_text(inputs)
	if (locale === "nl") return nl_mod_server_note_text(inputs)
	if (locale === "pl") return pl_mod_server_note_text(inputs)
	if (locale === "pt") return pt_mod_server_note_text(inputs)
	if (locale === "ru") return ru_mod_server_note_text(inputs)
	if (locale === "sv") return sv_mod_server_note_text(inputs)
	if (locale === "tr") return tr_mod_server_note_text(inputs)
	if (locale === "zh") return zh_mod_server_note_text(inputs)
	if (locale === "ja") return ja_mod_server_note_text(inputs)
	return en_mod_server_note_text(inputs)
});
