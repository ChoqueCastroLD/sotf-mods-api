/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Copy_FailedInputs */

const en_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not copy the address`)
};

const es_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudo copiar la dirección`)
};

const de_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresse konnte nicht kopiert werden`)
};

const fr_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible de copier l’adresse`)
};

const it_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile copiare l’indirizzo`)
};

const nl_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan het adres niet kopiëren`)
};

const pl_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się skopiować adresu`)
};

const pt_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível copiar o endereço`)
};

const ru_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось скопировать адрес`)
};

const sv_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att kopiera adressen`)
};

const tr_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres kopyalanamadı`)
};

const zh_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法复制地址`)
};

const ja_servers_copy_failed = /** @type {(inputs: Servers_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アドレスをコピーできませんでした`)
};

/**
* | output |
* | --- |
* | "Could not copy the address" |
*
* @param {Servers_Copy_FailedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_copy_failed = /** @type {((inputs?: Servers_Copy_FailedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Copy_FailedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_copy_failed(inputs)
	if (locale === "de") return de_servers_copy_failed(inputs)
	if (locale === "fr") return fr_servers_copy_failed(inputs)
	if (locale === "it") return it_servers_copy_failed(inputs)
	if (locale === "nl") return nl_servers_copy_failed(inputs)
	if (locale === "pl") return pl_servers_copy_failed(inputs)
	if (locale === "pt") return pt_servers_copy_failed(inputs)
	if (locale === "ru") return ru_servers_copy_failed(inputs)
	if (locale === "sv") return sv_servers_copy_failed(inputs)
	if (locale === "tr") return tr_servers_copy_failed(inputs)
	if (locale === "zh") return zh_servers_copy_failed(inputs)
	if (locale === "ja") return ja_servers_copy_failed(inputs)
	return en_servers_copy_failed(inputs)
});
