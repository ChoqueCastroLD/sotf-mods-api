/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Meta_DescriptionInputs */

const en_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Free launcher inside Sons of the Forest: install mods, modpacks and builds, keep separate profiles and join modded servers with the right mods.`)
};

const es_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher gratuito dentro de Sons of the Forest: instala mods, modpacks y builds, ten perfiles separados y únete a servidores con mods con los mods que necesitan.`)
};

const de_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kostenloser Launcher in Sons of the Forest: Mods, Modpacks und Builds installieren, getrennte Profile nutzen und Mod-Servern mit den richtigen Mods beitreten.`)
};

const fr_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher gratuit intégré à Sons of the Forest : installez des mods, des modpacks et des builds, gardez des profils séparés et rejoignez des serveurs moddés avec les bons mods.`)
};

const it_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher gratuito dentro Sons of the Forest: installa mod, modpack e build, tieni profili separati ed entra nei server moddati con le mod giuste.`)
};

const nl_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gratis launcher in Sons of the Forest: installeer mods, modpacks en builds, houd aparte profielen bij en speel op servers met mods, met precies de juiste mods.`)
};

const pl_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Darmowy launcher w Sons of the Forest: instaluj mody, modpacki i buildy, korzystaj z osobnych profili i dołączaj do serwerów z modami, mając właściwe mody.`)
};

const pt_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher gratuito dentro de Sons of the Forest: instale mods, modpacks e builds, mantenha perfis separados e entre em servidores com mods já com os mods certos.`)
};

const ru_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Бесплатный лаунчер внутри Sons of the Forest: устанавливайте моды, модпаки и постройки, держите отдельные профили и заходите на серверы с модами, имея нужные моды.`)
};

const sv_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gratis launcher inne i Sons of the Forest: installera moddar, modpaket och byggen, ha separata profiler och gå med i moddade servrar med rätt moddar.`)
};

const tr_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest içinde ücretsiz bir başlatıcı: mod, mod paketi ve yapı kur, ayrı profiller kullan ve modlu sunuculara doğru modlarla katıl.`)
};

const zh_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest 内的免费启动器：安装模组、整合包和建筑，使用相互独立的配置，并带着正确的模组加入模组服务器。`)
};

const ja_launcher_meta_description = /** @type {(inputs: Launcher_Meta_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest の中で動く無料のランチャー。MOD、Modパック、建築をインストールし、プロファイルを分けて管理し、必要な MOD をそろえて MOD サーバーに参加できます。`)
};

/**
* | output |
* | --- |
* | "Free launcher inside Sons of the Forest: install mods, modpacks and builds, keep separate profiles and join modded servers with the right mods." |
*
* @param {Launcher_Meta_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_meta_description = /** @type {((inputs?: Launcher_Meta_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Meta_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_meta_description(inputs)
	if (locale === "de") return de_launcher_meta_description(inputs)
	if (locale === "fr") return fr_launcher_meta_description(inputs)
	if (locale === "it") return it_launcher_meta_description(inputs)
	if (locale === "nl") return nl_launcher_meta_description(inputs)
	if (locale === "pl") return pl_launcher_meta_description(inputs)
	if (locale === "pt") return pt_launcher_meta_description(inputs)
	if (locale === "ru") return ru_launcher_meta_description(inputs)
	if (locale === "sv") return sv_launcher_meta_description(inputs)
	if (locale === "tr") return tr_launcher_meta_description(inputs)
	if (locale === "zh") return zh_launcher_meta_description(inputs)
	if (locale === "ja") return ja_launcher_meta_description(inputs)
	return en_launcher_meta_description(inputs)
});
