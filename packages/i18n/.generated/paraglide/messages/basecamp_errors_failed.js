/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Errors_FailedInputs */

const en_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not load the errors. Try again in a moment.`)
};

const es_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudieron cargar los errores. Inténtalo de nuevo en un momento.`)
};

const de_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Die Fehler konnten nicht geladen werden. Versuche es gleich noch einmal.`)
};

const fr_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible de charger les erreurs. Réessayez dans un instant.`)
};

const it_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile caricare gli errori. Riprova tra poco.`)
};

const nl_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De fouten konden niet worden geladen. Probeer het zo opnieuw.`)
};

const pl_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się wczytać błędów. Spróbuj za chwilę.`)
};

const pt_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível carregar os erros. Tente de novo em instantes.`)
};

const ru_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось загрузить ошибки. Попробуйте чуть позже.`)
};

const sv_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att läsa in felen. Försök igen om en stund.`)
};

const tr_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hatalar yüklenemedi. Birazdan yeniden dene.`)
};

const zh_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法加载错误，请稍后重试。`)
};

const ja_basecamp_errors_failed = /** @type {(inputs: Basecamp_Errors_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`エラーを読み込めませんでした。少し後でもう一度お試しください。`)
};

/**
* | output |
* | --- |
* | "Could not load the errors. Try again in a moment." |
*
* @param {Basecamp_Errors_FailedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_failed = /** @type {((inputs?: Basecamp_Errors_FailedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_FailedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_failed(inputs)
	if (locale === "de") return de_basecamp_errors_failed(inputs)
	if (locale === "fr") return fr_basecamp_errors_failed(inputs)
	if (locale === "it") return it_basecamp_errors_failed(inputs)
	if (locale === "nl") return nl_basecamp_errors_failed(inputs)
	if (locale === "pl") return pl_basecamp_errors_failed(inputs)
	if (locale === "pt") return pt_basecamp_errors_failed(inputs)
	if (locale === "ru") return ru_basecamp_errors_failed(inputs)
	if (locale === "sv") return sv_basecamp_errors_failed(inputs)
	if (locale === "tr") return tr_basecamp_errors_failed(inputs)
	if (locale === "zh") return zh_basecamp_errors_failed(inputs)
	if (locale === "ja") return ja_basecamp_errors_failed(inputs)
	return en_basecamp_errors_failed(inputs)
});
