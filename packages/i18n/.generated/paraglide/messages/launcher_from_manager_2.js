/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_From_Manager_2Inputs */

const en_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your saves stay in the Default profile, and the game keeps using its own save folder.`)
};

const es_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tus partidas guardadas se quedan en el perfil Default, y el juego sigue usando su propia carpeta de partidas.`)
};

const de_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Deine Spielstände bleiben im Profil Default, und das Spiel nutzt weiter seinen eigenen Speicherordner.`)
};

const fr_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vos sauvegardes restent dans le profil Default, et le jeu continue d’utiliser son propre dossier de sauvegardes.`)
};

const it_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I tuoi salvataggi restano nel profilo Default, e il gioco continua a usare la sua cartella dei salvataggi.`)
};

const nl_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Je saves blijven in het profiel Default, en de game blijft zijn eigen savemap gebruiken.`)
};

const pl_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Twoje zapisy zostają w profilu Default, a gra nadal korzysta z własnego folderu zapisów.`)
};

const pt_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seus saves ficam no perfil Default, e o jogo continua usando a própria pasta de saves.`)
};

const ru_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранения остаются в профиле Default, а игра по-прежнему использует свою папку сохранений.`)
};

const sv_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dina sparfiler stannar i profilen Default, och spelet fortsätter att använda sin egen mapp för sparfiler.`)
};

const tr_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kayıtların Default profilinde kalır ve oyun kendi kayıt klasörünü kullanmaya devam eder.`)
};

const zh_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`你的存档保留在 Default 配置中，游戏也继续使用自己的存档文件夹。`)
};

const ja_launcher_from_manager_2 = /** @type {(inputs: Launcher_From_Manager_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`セーブデータは Default プロファイルに残り、ゲームは引き続き自身のセーブフォルダを使います。`)
};

/**
* | output |
* | --- |
* | "Your saves stay in the Default profile, and the game keeps using its own save folder." |
*
* @param {Launcher_From_Manager_2Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_from_manager_2 = /** @type {((inputs?: Launcher_From_Manager_2Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_2Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_from_manager_2(inputs)
	if (locale === "de") return de_launcher_from_manager_2(inputs)
	if (locale === "fr") return fr_launcher_from_manager_2(inputs)
	if (locale === "it") return it_launcher_from_manager_2(inputs)
	if (locale === "nl") return nl_launcher_from_manager_2(inputs)
	if (locale === "pl") return pl_launcher_from_manager_2(inputs)
	if (locale === "pt") return pt_launcher_from_manager_2(inputs)
	if (locale === "ru") return ru_launcher_from_manager_2(inputs)
	if (locale === "sv") return sv_launcher_from_manager_2(inputs)
	if (locale === "tr") return tr_launcher_from_manager_2(inputs)
	if (locale === "zh") return zh_launcher_from_manager_2(inputs)
	if (locale === "ja") return ja_launcher_from_manager_2(inputs)
	return en_launcher_from_manager_2(inputs)
});
