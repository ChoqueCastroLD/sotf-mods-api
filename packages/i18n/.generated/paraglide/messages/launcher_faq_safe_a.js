/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Safe_AInputs */

const en_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`The launcher is open source on GitHub and built on RedLoader. Updates are checked against GitHub's checksum before they run, and your profiles are backed up first.`)
};

const es_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`El launcher es de código abierto en GitHub y está basado en RedLoader. Las actualizaciones se comprueban con la suma de verificación de GitHub antes de ejecutarse, y antes se hace una copia de seguridad de tus perfiles.`)
};

const de_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Der Launcher ist Open Source auf GitHub und basiert auf RedLoader. Updates werden vor dem Start mit der Prüfsumme von GitHub abgeglichen, und deine Profile werden vorher gesichert.`)
};

const fr_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le launcher est open source sur GitHub et basé sur RedLoader. Les mises à jour sont vérifiées avec la somme de contrôle de GitHub avant de s’exécuter, et vos profils sont sauvegardés d’abord.`)
};

const it_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Il launcher è open source su GitHub ed è basato su RedLoader. Gli aggiornamenti vengono verificati con il checksum di GitHub prima di essere avviati, e prima viene fatto un backup dei tuoi profili.`)
};

const nl_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De launcher is open source op GitHub en gebouwd op RedLoader. Updates worden gecontroleerd met de checksum van GitHub voordat ze draaien, en je profielen worden eerst geback-upt.`)
};

const pl_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher ma otwarty kod źródłowy w serwisie GitHub i jest oparty na RedLoader. Przed uruchomieniem aktualizacje są sprawdzane sumą kontrolną z serwisu GitHub, a twoje profile najpierw trafiają do kopii zapasowej.`)
};

const pt_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O launcher tem código aberto no GitHub e é feito com base no RedLoader. As atualizações são verificadas com o checksum do GitHub antes de rodar, e seus perfis recebem um backup antes.`)
};

const ru_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`У лаунчера открытый исходный код на GitHub, и он основан на RedLoader. Перед запуском обновления сверяются с контрольной суммой с GitHub, а для ваших профилей сначала создаётся резервная копия.`)
};

const sv_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launchern har öppen källkod på GitHub och bygger på RedLoader. Uppdateringar kontrolleras mot kontrollsumman på GitHub innan de körs, och dina profiler säkerhetskopieras först.`)
};

const tr_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcı GitHub'da açık kaynaklıdır ve RedLoader üzerine kuruludur. Güncellemeler çalıştırılmadan önce GitHub'daki sağlama toplamıyla doğrulanır ve önce profillerin yedeklenir.`)
};

const zh_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器在 GitHub 上开源，基于 RedLoader 构建。更新在运行前会用 GitHub 的校验和进行验证，并会先备份你的配置。`)
};

const ja_launcher_faq_safe_a = /** @type {(inputs: Launcher_Faq_Safe_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーは GitHub で公開されているオープンソースで、RedLoader をベースにしています。アップデートは実行前に GitHub のチェックサムで検証され、先にプロファイルがバックアップされます。`)
};

/**
* | output |
* | --- |
* | "The launcher is open source on GitHub and built on RedLoader. Updates are checked against GitHub's checksum before they run, and your profiles are backed up ..." |
*
* @param {Launcher_Faq_Safe_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_safe_a = /** @type {((inputs?: Launcher_Faq_Safe_AInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Safe_AInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_safe_a(inputs)
	if (locale === "de") return de_launcher_faq_safe_a(inputs)
	if (locale === "fr") return fr_launcher_faq_safe_a(inputs)
	if (locale === "it") return it_launcher_faq_safe_a(inputs)
	if (locale === "nl") return nl_launcher_faq_safe_a(inputs)
	if (locale === "pl") return pl_launcher_faq_safe_a(inputs)
	if (locale === "pt") return pt_launcher_faq_safe_a(inputs)
	if (locale === "ru") return ru_launcher_faq_safe_a(inputs)
	if (locale === "sv") return sv_launcher_faq_safe_a(inputs)
	if (locale === "tr") return tr_launcher_faq_safe_a(inputs)
	if (locale === "zh") return zh_launcher_faq_safe_a(inputs)
	if (locale === "ja") return ja_launcher_faq_safe_a(inputs)
	return en_launcher_faq_safe_a(inputs)
});
