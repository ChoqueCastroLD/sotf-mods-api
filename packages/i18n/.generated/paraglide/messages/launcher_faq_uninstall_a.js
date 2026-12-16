/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Uninstall_AInputs */

const en_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`To turn mods off, delete version.dll and doorstop_config.ini from the game folder. To remove everything, also delete the _Redloader and Mods folders. That removes your profiles and their saves too, so back them up first.`)
};

const es_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Para desactivar los mods, borra version.dll y doorstop_config.ini de la carpeta del juego. Para quitarlo todo, borra también las carpetas _Redloader y Mods. Eso también elimina tus perfiles y sus partidas, así que haz antes una copia de seguridad.`)
};

const de_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um Mods auszuschalten, lösche version.dll und doorstop_config.ini aus dem Spielordner. Um alles zu entfernen, lösche zusätzlich die Ordner _Redloader und Mods. Damit werden auch deine Profile und ihre Spielstände gelöscht, also sichere sie vorher.`)
};

const fr_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pour désactiver les mods, supprimez version.dll et doorstop_config.ini du dossier du jeu. Pour tout retirer, supprimez aussi les dossiers _Redloader et Mods. Cela supprime également vos profils et leurs sauvegardes, alors faites-en d’abord une copie.`)
};

const it_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Per disattivare le mod, elimina version.dll e doorstop_config.ini dalla cartella del gioco. Per rimuovere tutto, elimina anche le cartelle _Redloader e Mods. Così vengono rimossi anche i tuoi profili e i loro salvataggi, quindi fanne prima un backup.`)
};

const nl_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om mods uit te zetten, verwijder je version.dll en doorstop_config.ini uit de gamemap. Om alles te verwijderen, verwijder je ook de mappen _Redloader en Mods. Daarmee verdwijnen ook je profielen en hun saves, dus maak eerst een back-up.`)
};

const pl_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aby wyłączyć mody, usuń version.dll i doorstop_config.ini z folderu gry. Aby usunąć wszystko, usuń też foldery _Redloader i Mods. To usuwa także twoje profile i ich zapisy, więc najpierw zrób ich kopię zapasową.`)
};

const pt_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Para desativar os mods, apague version.dll e doorstop_config.ini da pasta do jogo. Para remover tudo, apague também as pastas _Redloader e Mods. Isso também remove seus perfis e os saves deles, então faça um backup antes.`)
};

const ru_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Чтобы отключить моды, удалите version.dll и doorstop_config.ini из папки игры. Чтобы удалить всё, удалите также папки _Redloader и Mods. При этом удалятся и ваши профили с их сохранениями, поэтому сначала сделайте резервную копию.`)
};

const sv_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`För att stänga av moddar tar du bort version.dll och doorstop_config.ini från spelmappen. För att ta bort allt tar du också bort mapparna _Redloader och Mods. Då försvinner även dina profiler och deras sparfiler, så säkerhetskopiera dem först.`)
};

const tr_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modları kapatmak için oyun klasöründen version.dll ve doorstop_config.ini dosyalarını sil. Her şeyi kaldırmak için _Redloader ve Mods klasörlerini de sil. Bu işlem profillerini ve kayıtlarını da siler, bu yüzden önce yedek al.`)
};

const zh_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`要停用模组，请从游戏文件夹删除 version.dll 和 doorstop_config.ini。要彻底移除，还需删除 _Redloader 和 Mods 文件夹。这也会删除你的配置及其存档，请先备份。`)
};

const ja_launcher_faq_uninstall_a = /** @type {(inputs: Launcher_Faq_Uninstall_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MOD を無効にするには、ゲームフォルダから version.dll と doorstop_config.ini を削除します。すべて削除するには、_Redloader フォルダと Mods フォルダも削除します。プロファイルとそのセーブデータも消えるので、先にバックアップしてください。`)
};

/**
* | output |
* | --- |
* | "To turn mods off, delete version.dll and doorstop_config.ini from the game folder. To remove everything, also delete the _Redloader and Mods folders. That re..." |
*
* @param {Launcher_Faq_Uninstall_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_uninstall_a = /** @type {((inputs?: Launcher_Faq_Uninstall_AInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Uninstall_AInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_uninstall_a(inputs)
	if (locale === "de") return de_launcher_faq_uninstall_a(inputs)
	if (locale === "fr") return fr_launcher_faq_uninstall_a(inputs)
	if (locale === "it") return it_launcher_faq_uninstall_a(inputs)
	if (locale === "nl") return nl_launcher_faq_uninstall_a(inputs)
	if (locale === "pl") return pl_launcher_faq_uninstall_a(inputs)
	if (locale === "pt") return pt_launcher_faq_uninstall_a(inputs)
	if (locale === "ru") return ru_launcher_faq_uninstall_a(inputs)
	if (locale === "sv") return sv_launcher_faq_uninstall_a(inputs)
	if (locale === "tr") return tr_launcher_faq_uninstall_a(inputs)
	if (locale === "zh") return zh_launcher_faq_uninstall_a(inputs)
	if (locale === "ja") return ja_launcher_faq_uninstall_a(inputs)
	return en_launcher_faq_uninstall_a(inputs)
});
