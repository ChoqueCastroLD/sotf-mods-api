/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_ProblemInputs */

const en_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Something went wrong? Open an issue on GitHub and attach _Redloader/Latest.log.`)
};

const es_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Algo ha fallado? Abre un issue en GitHub y adjunta _Redloader/Latest.log.`)
};

const de_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Etwas ist schiefgelaufen? Eröffne ein Issue auf GitHub und hänge _Redloader/Latest.log an.`)
};

const fr_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un problème ? Ouvrez une issue sur GitHub et joignez _Redloader/Latest.log.`)
};

const it_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Qualcosa è andato storto? Apri una issue su GitHub e allega _Redloader/Latest.log.`)
};

const nl_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ging er iets mis? Open een issue op GitHub en voeg _Redloader/Latest.log toe.`)
};

const pl_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Coś poszło nie tak? Zgłoś problem w serwisie GitHub i dołącz plik _Redloader/Latest.log.`)
};

const pt_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Algo deu errado? Abra uma issue no GitHub e anexe o _Redloader/Latest.log.`)
};

const ru_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Что-то пошло не так? Создайте issue на GitHub и приложите _Redloader/Latest.log.`)
};

const sv_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gick något fel? Öppna ett ärende på GitHub och bifoga _Redloader/Latest.log.`)
};

const tr_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir sorun mu çıktı? GitHub'da bir issue aç ve _Redloader/Latest.log dosyasını ekle.`)
};

const zh_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`遇到问题？请在 GitHub 上提交 issue，并附上 _Redloader/Latest.log。`)
};

const ja_launcher_problem = /** @type {(inputs: Launcher_ProblemInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`問題が起きましたか？GitHub で Issue を作成し、_Redloader/Latest.log を添付してください。`)
};

/**
* | output |
* | --- |
* | "Something went wrong? Open an issue on GitHub and attach _Redloader/Latest.log." |
*
* @param {Launcher_ProblemInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_problem = /** @type {((inputs?: Launcher_ProblemInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_ProblemInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_problem(inputs)
	if (locale === "de") return de_launcher_problem(inputs)
	if (locale === "fr") return fr_launcher_problem(inputs)
	if (locale === "it") return it_launcher_problem(inputs)
	if (locale === "nl") return nl_launcher_problem(inputs)
	if (locale === "pl") return pl_launcher_problem(inputs)
	if (locale === "pt") return pt_launcher_problem(inputs)
	if (locale === "ru") return ru_launcher_problem(inputs)
	if (locale === "sv") return sv_launcher_problem(inputs)
	if (locale === "tr") return tr_launcher_problem(inputs)
	if (locale === "zh") return zh_launcher_problem(inputs)
	if (locale === "ja") return ja_launcher_problem(inputs)
	return en_launcher_problem(inputs)
});
