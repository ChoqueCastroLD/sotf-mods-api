export type LocalizedString = import('../runtime.js').LocalizedString;
export type Profile_Milestone_ProgressInputs = {
    downloads: NonNullable<unknown>;
    target: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{downloads} of {target} downloads" |
*
* @param {Profile_Milestone_ProgressInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const profile_milestone_progress: ((inputs: Profile_Milestone_ProgressInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestone_ProgressInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
