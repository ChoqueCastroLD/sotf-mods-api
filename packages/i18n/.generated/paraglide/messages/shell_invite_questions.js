/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_QuestionsInputs */

const en_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ask about uploads, your account or a mod that won't load`)
};

const es_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pregunta por subidas, tu cuenta o un mod que no carga`)
};

const de_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Frag nach Uploads, deinem Konto oder einem Mod, der nicht lädt`)
};

const fr_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Posez vos questions sur les mises en ligne, votre compte ou un mod qui ne se charge pas`)
};

const it_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chiedi di caricamenti, del tuo account o di una mod che non si carica`)
};

const nl_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stel vragen over uploads, je account of een mod die niet laadt`)
};

const pl_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pytaj o przesyłanie plików, swoje konto lub mod, który się nie wczytuje`)
};

const pt_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pergunte sobre envios, sua conta ou um mod que não carrega`)
};

const ru_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Спросите о загрузках, аккаунте или моде, который не запускается`)
};

const sv_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fråga om uppladdningar, ditt konto eller en modd som inte laddar`)
};

const tr_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yüklemeler, hesabın veya yüklenmeyen bir mod hakkında soru sor`)
};

const zh_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`询问上传、账号或无法加载的模组`)
};

const ja_shell_invite_questions = /** @type {(inputs: Shell_Invite_QuestionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アップロード、アカウント、読み込まれない Mod について質問できます`)
};

/**
* | output |
* | --- |
* | "Ask about uploads, your account or a mod that won't load" |
*
* @param {Shell_Invite_QuestionsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_questions = /** @type {((inputs?: Shell_Invite_QuestionsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_QuestionsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_questions(inputs)
	if (locale === "de") return de_shell_invite_questions(inputs)
	if (locale === "fr") return fr_shell_invite_questions(inputs)
	if (locale === "it") return it_shell_invite_questions(inputs)
	if (locale === "nl") return nl_shell_invite_questions(inputs)
	if (locale === "pl") return pl_shell_invite_questions(inputs)
	if (locale === "pt") return pt_shell_invite_questions(inputs)
	if (locale === "ru") return ru_shell_invite_questions(inputs)
	if (locale === "sv") return sv_shell_invite_questions(inputs)
	if (locale === "tr") return tr_shell_invite_questions(inputs)
	if (locale === "zh") return zh_shell_invite_questions(inputs)
	if (locale === "ja") return ja_shell_invite_questions(inputs)
	return en_shell_invite_questions(inputs)
});
