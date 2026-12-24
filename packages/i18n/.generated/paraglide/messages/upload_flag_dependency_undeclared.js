/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Upload_Flag_Dependency_UndeclaredInputs */

const en_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your mod uses another mod that its manifest doesn’t list. We added it as a dependency; change it if players don’t need it:`)
};

const es_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tu mod usa otro mod que no aparece en su manifiesto. Lo añadimos como dependencia; cámbialo si los jugadores no lo necesitan:`)
};

const de_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dein Mod nutzt einen anderen Mod, der nicht im Manifest steht. Wir haben ihn als Abhängigkeit hinzugefügt; ändere das, falls Spieler ihn nicht brauchen:`)
};

const fr_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Votre mod utilise un autre mod absent de son manifeste. Nous l’avons ajouté comme dépendance ; modifiez-le si les joueurs n’en ont pas besoin :`)
};

const it_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`La tua mod usa un’altra mod che non è nel manifest. L’abbiamo aggiunta come dipendenza; modificala se ai giocatori non serve:`)
};

const nl_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Je mod gebruikt een andere mod die niet in het manifest staat. We hebben hem als afhankelijkheid toegevoegd; pas het aan als spelers hem niet nodig hebben:`)
};

const pl_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Twój mod używa innego moda, którego nie ma w manifeście. Dodaliśmy go jako zależność; zmień to, jeśli gracze go nie potrzebują:`)
};

const pt_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seu mod usa outro mod que não está no manifesto. Nós o adicionamos como dependência; mude se os jogadores não precisarem dele:`)
};

const ru_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ваш мод использует другой мод, которого нет в манифесте. Мы добавили его в зависимости; измените это, если игрокам он не нужен:`)
};

const sv_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Din mod använder en annan mod som inte finns i manifestet. Vi lade till den som beroende; ändra om spelare inte behöver den:`)
};

const tr_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modun, manifestinde olmayan başka bir modu kullanıyor. Bağımlılık olarak ekledik; oyuncuların ihtiyacı yoksa değiştir:`)
};

const zh_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`你的模组使用了清单中未列出的另一个模组。我们已将其添加为依赖；如果玩家不需要，请修改：`)
};

const ja_upload_flag_dependency_undeclared = /** @type {(inputs: Upload_Flag_Dependency_UndeclaredInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`この MOD はマニフェストに無い別の MOD を使っています。依存関係に追加しました。プレイヤーに不要なら変更してください：`)
};

/**
* | output |
* | --- |
* | "Your mod uses another mod that its manifest doesn’t list. We added it as a dependency; change it if players don’t need it:" |
*
* @param {Upload_Flag_Dependency_UndeclaredInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const upload_flag_dependency_undeclared = /** @type {((inputs?: Upload_Flag_Dependency_UndeclaredInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Flag_Dependency_UndeclaredInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_upload_flag_dependency_undeclared(inputs)
	if (locale === "de") return de_upload_flag_dependency_undeclared(inputs)
	if (locale === "fr") return fr_upload_flag_dependency_undeclared(inputs)
	if (locale === "it") return it_upload_flag_dependency_undeclared(inputs)
	if (locale === "nl") return nl_upload_flag_dependency_undeclared(inputs)
	if (locale === "pl") return pl_upload_flag_dependency_undeclared(inputs)
	if (locale === "pt") return pt_upload_flag_dependency_undeclared(inputs)
	if (locale === "ru") return ru_upload_flag_dependency_undeclared(inputs)
	if (locale === "sv") return sv_upload_flag_dependency_undeclared(inputs)
	if (locale === "tr") return tr_upload_flag_dependency_undeclared(inputs)
	if (locale === "zh") return zh_upload_flag_dependency_undeclared(inputs)
	if (locale === "ja") return ja_upload_flag_dependency_undeclared(inputs)
	return en_upload_flag_dependency_undeclared(inputs)
});
