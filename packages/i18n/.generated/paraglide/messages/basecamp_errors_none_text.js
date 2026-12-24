/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ days: NonNullable<unknown> }} Basecamp_Errors_None_TextInputs */

const en_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nobody used the latest version with SotF Mods Launcher in the last ${i?.days} days. Errors appear here when someone does.`)
};

const es_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nadie usó la última versión con SotF Mods Launcher en los últimos ${i?.days} días. Los errores aparecerán aquí cuando alguien la use.`)
};

const de_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`In den letzten ${i?.days} Tagen hat niemand die neueste Version mit SotF Mods Launcher genutzt. Fehler erscheinen hier, sobald es jemand tut.`)
};

const fr_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Personne n’a utilisé la dernière version avec SotF Mods Launcher ces ${i?.days} derniers jours. Les erreurs apparaîtront ici.`)
};

const it_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nessuno ha usato l’ultima versione con SotF Mods Launcher negli ultimi ${i?.days} giorni. Gli errori compariranno qui.`)
};

const nl_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Niemand gebruikte de laatste versie met SotF Mods Launcher in de afgelopen ${i?.days} dagen. Fouten verschijnen hier zodra iemand dat doet.`)
};

const pl_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nikt nie użył najnowszej wersji w SotF Mods Launcher w ciągu ostatnich ${i?.days} dni. Błędy pojawią się tutaj, gdy ktoś jej użyje.`)
};

const pt_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ninguém usou a última versão com o SotF Mods Launcher nos últimos ${i?.days} dias. Os erros aparecerão aqui quando alguém usar.`)
};

const ru_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`За последние ${i?.days} дней никто не запускал последнюю версию в SotF Mods Launcher. Ошибки появятся здесь, когда это случится.`)
};

const sv_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ingen har använt den senaste versionen med SotF Mods Launcher de senaste ${i?.days} dagarna. Fel visas här när någon gör det.`)
};

const tr_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Son ${i?.days} günde kimse son sürümü SotF Mods Launcher ile kullanmadı. Kullanıldığında hatalar burada görünür.`)
};

const zh_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`最近 ${i?.days} 天没有人通过 SotF Mods Launcher 使用最新版本。有人使用后，错误会显示在这里。`)
};

const ja_basecamp_errors_none_text = /** @type {(inputs: Basecamp_Errors_None_TextInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`過去 ${i?.days} 日間、SotF Mods Launcher で最新版を使った人はいません。使われるとここにエラーが表示されます。`)
};

/**
* | output |
* | --- |
* | "Nobody used the latest version with SotF Mods Launcher in the last {days} days. Errors appear here when someone does." |
*
* @param {Basecamp_Errors_None_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_none_text = /** @type {((inputs: Basecamp_Errors_None_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_None_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_none_text(inputs)
	if (locale === "de") return de_basecamp_errors_none_text(inputs)
	if (locale === "fr") return fr_basecamp_errors_none_text(inputs)
	if (locale === "it") return it_basecamp_errors_none_text(inputs)
	if (locale === "nl") return nl_basecamp_errors_none_text(inputs)
	if (locale === "pl") return pl_basecamp_errors_none_text(inputs)
	if (locale === "pt") return pt_basecamp_errors_none_text(inputs)
	if (locale === "ru") return ru_basecamp_errors_none_text(inputs)
	if (locale === "sv") return sv_basecamp_errors_none_text(inputs)
	if (locale === "tr") return tr_basecamp_errors_none_text(inputs)
	if (locale === "zh") return zh_basecamp_errors_none_text(inputs)
	if (locale === "ja") return ja_basecamp_errors_none_text(inputs)
	return en_basecamp_errors_none_text(inputs)
});
