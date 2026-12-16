/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Release_NotesInputs */

const en_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Release notes`)
};

const es_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Notas de la versión`)
};

const de_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versionshinweise`)
};

const fr_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Notes de version`)
};

const it_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Note di rilascio`)
};

const nl_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Releasenotes`)
};

const pl_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Informacje o wydaniu`)
};

const pt_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Notas da versão`)
};

const ru_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Список изменений`)
};

const sv_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versionsinformation`)
};

const tr_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sürüm notları`)
};

const zh_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`更新说明`)
};

const ja_launcher_release_notes = /** @type {(inputs: Launcher_Release_NotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`リリースノート`)
};

/**
* | output |
* | --- |
* | "Release notes" |
*
* @param {Launcher_Release_NotesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_release_notes = /** @type {((inputs?: Launcher_Release_NotesInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Release_NotesInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_release_notes(inputs)
	if (locale === "de") return de_launcher_release_notes(inputs)
	if (locale === "fr") return fr_launcher_release_notes(inputs)
	if (locale === "it") return it_launcher_release_notes(inputs)
	if (locale === "nl") return nl_launcher_release_notes(inputs)
	if (locale === "pl") return pl_launcher_release_notes(inputs)
	if (locale === "pt") return pt_launcher_release_notes(inputs)
	if (locale === "ru") return ru_launcher_release_notes(inputs)
	if (locale === "sv") return sv_launcher_release_notes(inputs)
	if (locale === "tr") return tr_launcher_release_notes(inputs)
	if (locale === "zh") return zh_launcher_release_notes(inputs)
	if (locale === "ja") return ja_launcher_release_notes(inputs)
	return en_launcher_release_notes(inputs)
});
