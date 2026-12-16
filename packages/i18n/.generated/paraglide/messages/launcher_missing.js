/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_MissingInputs */

const en_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Don't have the launcher?`)
};

const es_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿No tienes el launcher?`)
};

const de_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Du hast den Launcher noch nicht?`)
};

const fr_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vous n’avez pas le launcher ?`)
};

const it_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non hai il launcher?`)
};

const nl_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Heb je de launcher niet?`)
};

const pl_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie masz launchera?`)
};

const pt_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não tem o launcher?`)
};

const ru_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет лаунчера?`)
};

const sv_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Har du inte launchern?`)
};

const tr_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcın yok mu?`)
};

const zh_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`还没有启动器？`)
};

const ja_launcher_missing = /** @type {(inputs: Launcher_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーをお持ちでないですか？`)
};

/**
* | output |
* | --- |
* | "Don't have the launcher?" |
*
* @param {Launcher_MissingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_missing = /** @type {((inputs?: Launcher_MissingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_MissingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_missing(inputs)
	if (locale === "de") return de_launcher_missing(inputs)
	if (locale === "fr") return fr_launcher_missing(inputs)
	if (locale === "it") return it_launcher_missing(inputs)
	if (locale === "nl") return nl_launcher_missing(inputs)
	if (locale === "pl") return pl_launcher_missing(inputs)
	if (locale === "pt") return pt_launcher_missing(inputs)
	if (locale === "ru") return ru_launcher_missing(inputs)
	if (locale === "sv") return sv_launcher_missing(inputs)
	if (locale === "tr") return tr_launcher_missing(inputs)
	if (locale === "zh") return zh_launcher_missing(inputs)
	if (locale === "ja") return ja_launcher_missing(inputs)
	return en_launcher_missing(inputs)
});
