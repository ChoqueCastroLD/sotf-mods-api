/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Updates_TextInputs */

const en_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`New versions download in the background and are checked before they run. Your profiles are backed up first, and a version that fails rolls back on its own.`)
};

const es_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Las versiones nuevas se descargan en segundo plano y se comprueban antes de ejecutarse. Antes se hace una copia de seguridad de tus perfiles, y si una versión falla, el launcher vuelve solo a la anterior.`)
};

const de_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neue Versionen werden im Hintergrund heruntergeladen und vor dem Start geprüft. Deine Profile werden vorher gesichert, und wenn eine Version nicht funktioniert, kehrt der Launcher von selbst zur vorherigen zurück.`)
};

const fr_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les nouvelles versions se téléchargent en arrière-plan et sont vérifiées avant de s’exécuter. Vos profils sont sauvegardés d’abord, et si une version échoue, le launcher revient de lui-même à la précédente.`)
};

const it_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le nuove versioni si scaricano in background e vengono verificate prima di essere avviate. Prima viene fatto un backup dei tuoi profili, e se una versione non funziona il launcher torna da solo a quella precedente.`)
};

const nl_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nieuwe versies worden op de achtergrond gedownload en gecontroleerd voordat ze draaien. Je profielen worden eerst geback-upt, en als een versie mislukt, gaat de launcher vanzelf terug naar de vorige.`)
};

const pl_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nowe wersje pobierają się w tle i są sprawdzane przed uruchomieniem. Najpierw powstaje kopia zapasowa twoich profili, a jeśli wersja nie działa, launcher sam wraca do poprzedniej.`)
};

const pt_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Novas versões são baixadas em segundo plano e verificadas antes de rodar. Seus perfis recebem um backup antes, e se uma versão falhar, o launcher volta sozinho para a anterior.`)
};

const ru_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новые версии скачиваются в фоне и проверяются перед запуском. Сначала создаётся резервная копия ваших профилей, а если версия не работает, лаунчер сам возвращается к предыдущей.`)
};

const sv_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nya versioner laddas ner i bakgrunden och kontrolleras innan de körs. Dina profiler säkerhetskopieras först, och om en version inte fungerar går launchern själv tillbaka till den förra.`)
};

const tr_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yeni sürümler arka planda indirilir ve çalıştırılmadan önce doğrulanır. Önce profillerin yedeklenir. Bir sürüm çalışmazsa başlatıcı kendiliğinden önceki sürüme döner.`)
};

const zh_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`新版本在后台下载，运行前会先校验。更新前会先备份你的配置，如果某个版本出错，启动器会自动回退到上一个版本。`)
};

const ja_launcher_feature_updates_text = /** @type {(inputs: Launcher_Feature_Updates_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`新しいバージョンはバックグラウンドでダウンロードされ、実行前に検証されます。先にプロファイルがバックアップされ、動かないバージョンは自動で元に戻ります。`)
};

/**
* | output |
* | --- |
* | "New versions download in the background and are checked before they run. Your profiles are backed up first, and a version that fails rolls back on its own." |
*
* @param {Launcher_Feature_Updates_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_updates_text = /** @type {((inputs?: Launcher_Feature_Updates_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Updates_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_updates_text(inputs)
	if (locale === "de") return de_launcher_feature_updates_text(inputs)
	if (locale === "fr") return fr_launcher_feature_updates_text(inputs)
	if (locale === "it") return it_launcher_feature_updates_text(inputs)
	if (locale === "nl") return nl_launcher_feature_updates_text(inputs)
	if (locale === "pl") return pl_launcher_feature_updates_text(inputs)
	if (locale === "pt") return pt_launcher_feature_updates_text(inputs)
	if (locale === "ru") return ru_launcher_feature_updates_text(inputs)
	if (locale === "sv") return sv_launcher_feature_updates_text(inputs)
	if (locale === "tr") return tr_launcher_feature_updates_text(inputs)
	if (locale === "zh") return zh_launcher_feature_updates_text(inputs)
	if (locale === "ja") return ja_launcher_feature_updates_text(inputs)
	return en_launcher_feature_updates_text(inputs)
});
