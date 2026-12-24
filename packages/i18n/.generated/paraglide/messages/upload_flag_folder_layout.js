/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Upload_Flag_Folder_LayoutInputs */

const en_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`The mod won’t load where players extract it. Its DLL and its folder must be at the top of the zip or inside Mods:`)
};

const es_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`El mod no cargará donde los jugadores lo extraen. Su DLL y su carpeta deben estar en la raíz del zip o dentro de Mods:`)
};

const de_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Der Mod lädt nicht dort, wo Spieler ihn entpacken. Die DLL und ihr Ordner müssen oben im Zip oder in Mods liegen:`)
};

const fr_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le mod ne se chargera pas là où les joueurs l’extraient. Sa DLL et son dossier doivent être à la racine du zip ou dans Mods :`)
};

const it_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`La mod non si caricherà dove i giocatori la estraggono. La DLL e la sua cartella devono stare nella radice dello zip o dentro Mods:`)
};

const nl_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De mod laadt niet waar spelers hem uitpakken. De DLL en de map horen bovenaan in de zip of in Mods:`)
};

const pl_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod nie wczyta się tam, gdzie gracze go wypakują. Plik DLL i jego folder muszą być w głównym katalogu zip lub w Mods:`)
};

const pt_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O mod não vai carregar onde os jogadores o extraem. A DLL e a pasta precisam ficar na raiz do zip ou dentro de Mods:`)
};

const ru_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мод не загрузится там, куда его распакуют игроки. DLL и её папка должны лежать в корне архива или в Mods:`)
};

const sv_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modden laddas inte där spelare packar upp den. DLL-filen och dess mapp ska ligga överst i zip-filen eller i Mods:`)
};

const tr_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod, oyuncuların çıkardığı yerde yüklenmez. DLL ve klasörü zip’in en üstünde ya da Mods içinde olmalı:`)
};

const zh_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`玩家解压后模组将无法加载。DLL 及其文件夹必须位于压缩包根目录或 Mods 文件夹内：`)
};

const ja_upload_flag_folder_layout = /** @type {(inputs: Upload_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイヤーが展開した場所では読み込まれません。DLL とそのフォルダーは zip の直下か Mods の中に置いてください：`)
};

/**
* | output |
* | --- |
* | "The mod won’t load where players extract it. Its DLL and its folder must be at the top of the zip or inside Mods:" |
*
* @param {Upload_Flag_Folder_LayoutInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const upload_flag_folder_layout = /** @type {((inputs?: Upload_Flag_Folder_LayoutInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Flag_Folder_LayoutInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_upload_flag_folder_layout(inputs)
	if (locale === "de") return de_upload_flag_folder_layout(inputs)
	if (locale === "fr") return fr_upload_flag_folder_layout(inputs)
	if (locale === "it") return it_upload_flag_folder_layout(inputs)
	if (locale === "nl") return nl_upload_flag_folder_layout(inputs)
	if (locale === "pl") return pl_upload_flag_folder_layout(inputs)
	if (locale === "pt") return pt_upload_flag_folder_layout(inputs)
	if (locale === "ru") return ru_upload_flag_folder_layout(inputs)
	if (locale === "sv") return sv_upload_flag_folder_layout(inputs)
	if (locale === "tr") return tr_upload_flag_folder_layout(inputs)
	if (locale === "zh") return zh_upload_flag_folder_layout(inputs)
	if (locale === "ja") return ja_upload_flag_folder_layout(inputs)
	return en_upload_flag_folder_layout(inputs)
});
