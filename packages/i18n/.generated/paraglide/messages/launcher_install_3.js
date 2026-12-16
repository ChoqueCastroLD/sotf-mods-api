/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_3Inputs */

const en_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Extract everything from the zip into that folder. If Windows asks, replace the existing files.`)
};

const es_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Extrae todo el contenido del zip en esa carpeta. Si Windows lo pregunta, reemplaza los archivos existentes.`)
};

const de_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entpacke den gesamten Inhalt des Zips in diesen Ordner. Wenn Windows fragt, ersetze die vorhandenen Dateien.`)
};

const fr_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Extrayez tout le contenu du zip dans ce dossier. Si Windows le demande, remplacez les fichiers existants.`)
};

const it_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Estrai tutto il contenuto dello zip in quella cartella. Se Windows lo chiede, sostituisci i file esistenti.`)
};

const nl_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pak alles uit de zip uit in die map. Vraagt Windows erom, vervang dan de bestaande bestanden.`)
};

const pl_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wypakuj całą zawartość pliku zip do tego folderu. Jeśli Windows zapyta, zastąp istniejące pliki.`)
};

const pt_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Extraia todo o conteúdo do zip nessa pasta. Se o Windows perguntar, substitua os arquivos existentes.`)
};

const ru_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Распакуйте всё содержимое архива в эту папку. Если Windows спросит, замените существующие файлы.`)
};

const sv_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Packa upp allt från zip-filen till den mappen. Om Windows frågar ersätter du de befintliga filerna.`)
};

const tr_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip dosyasındaki her şeyi bu klasöre çıkar. Windows sorarsa mevcut dosyaların üzerine yaz.`)
};

const zh_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`把 zip 中的所有内容解压到这个文件夹。如果 Windows 询问，请替换现有文件。`)
};

const ja_launcher_install_3 = /** @type {(inputs: Launcher_Install_3Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`zip の中身をすべてそのフォルダに展開します。Windows に確認されたら、既存のファイルを置き換えてください。`)
};

/**
* | output |
* | --- |
* | "Extract everything from the zip into that folder. If Windows asks, replace the existing files." |
*
* @param {Launcher_Install_3Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_3 = /** @type {((inputs?: Launcher_Install_3Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_3Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_3(inputs)
	if (locale === "de") return de_launcher_install_3(inputs)
	if (locale === "fr") return fr_launcher_install_3(inputs)
	if (locale === "it") return it_launcher_install_3(inputs)
	if (locale === "nl") return nl_launcher_install_3(inputs)
	if (locale === "pl") return pl_launcher_install_3(inputs)
	if (locale === "pt") return pt_launcher_install_3(inputs)
	if (locale === "ru") return ru_launcher_install_3(inputs)
	if (locale === "sv") return sv_launcher_install_3(inputs)
	if (locale === "tr") return tr_launcher_install_3(inputs)
	if (locale === "zh") return zh_launcher_install_3(inputs)
	if (locale === "ja") return ja_launcher_install_3(inputs)
	return en_launcher_install_3(inputs)
});
