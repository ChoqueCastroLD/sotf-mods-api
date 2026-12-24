/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ days: NonNullable<unknown> }} Basecamp_Errors_IntroInputs */

const en_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Latest version, last ${i?.days} days, from SotF Mods Launcher. The data is anonymous. An error can also come from another mod that touches yours.`)
};

const es_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Última versión, últimos ${i?.days} días, según SotF Mods Launcher. Los datos son anónimos. Un error también puede venir de otro mod que toca el tuyo.`)
};

const de_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Neueste Version, letzte ${i?.days} Tage, aus SotF Mods Launcher. Die Daten sind anonym. Ein Fehler kann auch von einem anderen Mod kommen, der deinen berührt.`)
};

const fr_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Dernière version, ${i?.days} derniers jours, via SotF Mods Launcher. Données anonymes. Une erreur peut aussi venir d’un autre mod qui touche au vôtre.`)
};

const it_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ultima versione, ultimi ${i?.days} giorni, da SotF Mods Launcher. I dati sono anonimi. Un errore può venire anche da un’altra mod che tocca la tua.`)
};

const nl_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Laatste versie, afgelopen ${i?.days} dagen, uit SotF Mods Launcher. De gegevens zijn anoniem. Een fout kan ook van een andere mod komen die de jouwe raakt.`)
};

const pl_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Najnowsza wersja, ostatnie ${i?.days} dni, z SotF Mods Launcher. Dane są anonimowe. Błąd może też pochodzić z innego moda, który wpływa na twój.`)
};

const pt_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Última versão, últimos ${i?.days} dias, do SotF Mods Launcher. Os dados são anônimos. Um erro também pode vir de outro mod que mexe no seu.`)
};

const ru_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Последняя версия, ${i?.days} дней, по данным SotF Mods Launcher. Данные анонимны. Ошибка может исходить и от другого мода, который затрагивает ваш.`)
};

const sv_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Senaste versionen, de senaste ${i?.days} dagarna, från SotF Mods Launcher. Uppgifterna är anonyma. Ett fel kan också komma från en annan mod som påverkar din.`)
};

const tr_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Son sürüm, son ${i?.days} gün, SotF Mods Launcher verisi. Veriler anonimdir. Hata, moduna dokunan başka bir moddan da gelebilir.`)
};

const zh_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`最新版本，最近 ${i?.days} 天，来自 SotF Mods Launcher。数据为匿名。错误也可能由影响你模组的其他模组引起。`)
};

const ja_basecamp_errors_intro = /** @type {(inputs: Basecamp_Errors_IntroInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`最新版、過去 ${i?.days} 日間、SotF Mods Launcher のデータです。データは匿名です。あなたの MOD に干渉する別の MOD が原因の場合もあります。`)
};

/**
* | output |
* | --- |
* | "Latest version, last {days} days, from SotF Mods Launcher. The data is anonymous. An error can also come from another mod that touches yours." |
*
* @param {Basecamp_Errors_IntroInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_intro = /** @type {((inputs: Basecamp_Errors_IntroInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_IntroInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_intro(inputs)
	if (locale === "de") return de_basecamp_errors_intro(inputs)
	if (locale === "fr") return fr_basecamp_errors_intro(inputs)
	if (locale === "it") return it_basecamp_errors_intro(inputs)
	if (locale === "nl") return nl_basecamp_errors_intro(inputs)
	if (locale === "pl") return pl_basecamp_errors_intro(inputs)
	if (locale === "pt") return pt_basecamp_errors_intro(inputs)
	if (locale === "ru") return ru_basecamp_errors_intro(inputs)
	if (locale === "sv") return sv_basecamp_errors_intro(inputs)
	if (locale === "tr") return tr_basecamp_errors_intro(inputs)
	if (locale === "zh") return zh_basecamp_errors_intro(inputs)
	if (locale === "ja") return ja_basecamp_errors_intro(inputs)
	return en_basecamp_errors_intro(inputs)
});
