/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_From_Manager_3Inputs */

const en_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiles you exported as .sotfprofile files can be imported in PROFILES.`)
};

const es_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Los perfiles que exportaste como archivos .sotfprofile se pueden importar en PROFILES.`)
};

const de_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profile, die du als .sotfprofile-Dateien exportiert hast, kannst du unter PROFILES importieren.`)
};

const fr_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les profils exportés en fichiers .sotfprofile peuvent être importés dans PROFILES.`)
};

const it_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I profili che hai esportato come file .sotfprofile si possono importare in PROFILES.`)
};

const nl_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profielen die je als .sotfprofile-bestanden hebt geëxporteerd, kun je importeren in PROFILES.`)
};

const pl_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profile wyeksportowane jako pliki .sotfprofile możesz zaimportować w PROFILES.`)
};

const pt_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Os perfis que você exportou como arquivos .sotfprofile podem ser importados em PROFILES.`)
};

const ru_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Профили, экспортированные в файлы .sotfprofile, можно импортировать в PROFILES.`)
};

const sv_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiler som du har exporterat som .sotfprofile-filer kan importeras under PROFILES.`)
};

const tr_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`.sotfprofile dosyası olarak dışa aktardığın profilleri PROFILES bölümünden içe aktarabilirsin.`)
};

const zh_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`导出为 .sotfprofile 文件的配置可以在 PROFILES 中导入。`)
};

const ja_launcher_from_manager_3 = /** @type {(inputs: Launcher_From_Manager_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`.sotfprofile ファイルとしてエクスポートしたプロファイルは PROFILES からインポートできます。`)
};

/**
* | output |
* | --- |
* | "Profiles you exported as .sotfprofile files can be imported in PROFILES." |
*
* @param {Launcher_From_Manager_3Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_from_manager_3 = /** @type {((inputs?: Launcher_From_Manager_3Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_3Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_from_manager_3(inputs)
	if (locale === "de") return de_launcher_from_manager_3(inputs)
	if (locale === "fr") return fr_launcher_from_manager_3(inputs)
	if (locale === "it") return it_launcher_from_manager_3(inputs)
	if (locale === "nl") return nl_launcher_from_manager_3(inputs)
	if (locale === "pl") return pl_launcher_from_manager_3(inputs)
	if (locale === "pt") return pt_launcher_from_manager_3(inputs)
	if (locale === "ru") return ru_launcher_from_manager_3(inputs)
	if (locale === "sv") return sv_launcher_from_manager_3(inputs)
	if (locale === "tr") return tr_launcher_from_manager_3(inputs)
	if (locale === "zh") return zh_launcher_from_manager_3(inputs)
	if (locale === "ja") return ja_launcher_from_manager_3(inputs)
	return en_launcher_from_manager_3(inputs)
});
