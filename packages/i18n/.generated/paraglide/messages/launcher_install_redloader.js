/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_RedloaderInputs */

const en_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Already using RedLoader 0.8.6? Replacing _Redloader/net6/RedLoader.dll with the RedLoader.dll of the release is enough. Keep a copy of the old file if you want to undo.`)
};

const es_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Ya usas RedLoader 0.8.6? Basta con reemplazar _Redloader/net6/RedLoader.dll por el RedLoader.dll de la versión publicada. Guarda una copia del archivo antiguo si quieres deshacerlo.`)
};

const de_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Du nutzt schon RedLoader 0.8.6? Dann reicht es, _Redloader/net6/RedLoader.dll durch die RedLoader.dll aus dem Release zu ersetzen. Behalte eine Kopie der alten Datei, falls du es rückgängig machen willst.`)
};

const fr_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vous utilisez déjà RedLoader 0.8.6 ? Il suffit de remplacer _Redloader/net6/RedLoader.dll par le RedLoader.dll de la version publiée. Gardez une copie de l’ancien fichier si vous voulez revenir en arrière.`)
};

const it_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usi già RedLoader 0.8.6? Basta sostituire _Redloader/net6/RedLoader.dll con il RedLoader.dll della release. Tieni una copia del vecchio file se vuoi tornare indietro.`)
};

const nl_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gebruik je RedLoader 0.8.6 al? Dan is het genoeg om _Redloader/net6/RedLoader.dll te vervangen door de RedLoader.dll uit de release. Bewaar een kopie van het oude bestand als je het ongedaan wilt kunnen maken.`)
};

const pl_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Masz już RedLoader 0.8.6? Wystarczy zastąpić _Redloader/net6/RedLoader.dll plikiem RedLoader.dll z wydania. Zachowaj kopię starego pliku, jeśli zechcesz to cofnąć.`)
};

const pt_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Já usa o RedLoader 0.8.6? Basta substituir _Redloader/net6/RedLoader.dll pelo RedLoader.dll da versão publicada. Guarde uma cópia do arquivo antigo se quiser desfazer.`)
};

const ru_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Уже используете RedLoader 0.8.6? Достаточно заменить _Redloader/net6/RedLoader.dll на RedLoader.dll из релиза. Сохраните копию старого файла, если захотите всё вернуть.`)
};

const sv_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använder du redan RedLoader 0.8.6? Då räcker det att ersätta _Redloader/net6/RedLoader.dll med RedLoader.dll från releasen. Spara en kopia av den gamla filen om du vill kunna ångra.`)
};

const tr_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zaten RedLoader 0.8.6 mı kullanıyorsun? _Redloader/net6/RedLoader.dll dosyasını sürümdeki RedLoader.dll ile değiştirmen yeterli. Geri almak istersen eski dosyanın bir kopyasını sakla.`)
};

const zh_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已经在用 RedLoader 0.8.6？只需用发布版中的 RedLoader.dll 替换 _Redloader/net6/RedLoader.dll。如果想撤销，请保留旧文件的副本。`)
};

const ja_launcher_install_redloader = /** @type {(inputs: Launcher_Install_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すでに RedLoader 0.8.6 を使っている場合は、_Redloader/net6/RedLoader.dll をリリースの RedLoader.dll に置き換えるだけで使えます。元に戻したい場合に備えて、古いファイルのコピーを残しておいてください。`)
};

/**
* | output |
* | --- |
* | "Already using RedLoader 0.8.6? Replacing _Redloader/net6/RedLoader.dll with the RedLoader.dll of the release is enough. Keep a copy of the old file if you wa..." |
*
* @param {Launcher_Install_RedloaderInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_redloader = /** @type {((inputs?: Launcher_Install_RedloaderInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_RedloaderInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_redloader(inputs)
	if (locale === "de") return de_launcher_install_redloader(inputs)
	if (locale === "fr") return fr_launcher_install_redloader(inputs)
	if (locale === "it") return it_launcher_install_redloader(inputs)
	if (locale === "nl") return nl_launcher_install_redloader(inputs)
	if (locale === "pl") return pl_launcher_install_redloader(inputs)
	if (locale === "pt") return pt_launcher_install_redloader(inputs)
	if (locale === "ru") return ru_launcher_install_redloader(inputs)
	if (locale === "sv") return sv_launcher_install_redloader(inputs)
	if (locale === "tr") return tr_launcher_install_redloader(inputs)
	if (locale === "zh") return zh_launcher_install_redloader(inputs)
	if (locale === "ja") return ja_launcher_install_redloader(inputs)
	return en_launcher_install_redloader(inputs)
});
