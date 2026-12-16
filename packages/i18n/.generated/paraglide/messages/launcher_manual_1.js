/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Manual_1Inputs */

const en_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Install Visual C++ for x64 if your PC does not have it yet:`)
};

const es_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instala Visual C++ para x64 si tu PC aún no lo tiene:`)
};

const de_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installiere Visual C++ für x64, falls es auf deinem PC noch fehlt:`)
};

const fr_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installez Visual C++ pour x64 si votre PC ne l’a pas encore :`)
};

const it_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installa Visual C++ per x64 se il tuo PC non lo ha ancora:`)
};

const nl_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installeer Visual C++ voor x64 als je pc het nog niet heeft:`)
};

const pl_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zainstaluj Visual C++ dla x64, jeśli Twój komputer jeszcze go nie ma:`)
};

const pt_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instale o Visual C++ para x64 se o seu PC ainda não tiver:`)
};

const ru_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установите Visual C++ для x64, если его ещё нет на вашем ПК:`)
};

const sv_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installera Visual C++ för x64 om din dator inte har det ännu:`)
};

const tr_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bilgisayarında henüz yoksa x64 için Visual C++ kur:`)
};

const zh_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`如果你的电脑还没有 Visual C++ x64，请先安装：`)
};

const ja_launcher_manual_1 = /** @type {(inputs: Launcher_Manual_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`PC に Visual C++ x64 版がない場合はインストールします。`)
};

/**
* | output |
* | --- |
* | "Install Visual C++ for x64 if your PC does not have it yet:" |
*
* @param {Launcher_Manual_1Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_manual_1 = /** @type {((inputs?: Launcher_Manual_1Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Manual_1Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_manual_1(inputs)
	if (locale === "de") return de_launcher_manual_1(inputs)
	if (locale === "fr") return fr_launcher_manual_1(inputs)
	if (locale === "it") return it_launcher_manual_1(inputs)
	if (locale === "nl") return nl_launcher_manual_1(inputs)
	if (locale === "pl") return pl_launcher_manual_1(inputs)
	if (locale === "pt") return pt_launcher_manual_1(inputs)
	if (locale === "ru") return ru_launcher_manual_1(inputs)
	if (locale === "sv") return sv_launcher_manual_1(inputs)
	if (locale === "tr") return tr_launcher_manual_1(inputs)
	if (locale === "zh") return zh_launcher_manual_1(inputs)
	if (locale === "ja") return ja_launcher_manual_1(inputs)
	return en_launcher_manual_1(inputs)
});
