import type { BlockParams } from "@platforma-open/milaboratories.repertoire-score.kind";
import type { PlRef } from "@platforma-sdk/model";
import { plRefsEqual } from "@platforma-sdk/model";
import type { BlockData } from "./types";

/**
 * The kind's params of `data`: the dataset, the subtitle and the whole scoring recipe -- the
 * fields a user sets by hand. Unlike `args`, the tier and weights are projected as stored rather
 * than resolved: this is the user's configuration, not the run's. The table / plot states are
 * view state, not configuration a template carries.
 */
export function templateParams(data: BlockData): BlockParams {
  return {
    inputAnchor: data.inputAnchor,
    filterRef: data.filterRef,
    // Not user configuration, but a template restores dependencies too: the formula records
    // WHICH signals were scored, only a ref names the block supplying one. Applying the
    // template repoints each ref at the new project.
    optionalSignalRefs: data.optionalSignalRefs,
    customBlockLabel: data.customBlockLabel,
    presetFamily: data.presetFamily,
    tierMode: data.tierMode,
    tier: data.tier,
    weightMode: data.weightMode,
    customWeights: data.customWeights,
    ntMutationsCenter: data.ntMutationsCenter,
  };
}

/**
 * `params` written onto `data`, the inverse of {@link templateParams}. Every field the params
 * describe is taken from them whole: an absent one is unset, or the default `init` gives for
 * the three modes. The view states and `subtitleLabel` are kept.
 *
 * `inputFeatures` is detection's read-out for the dataset, subset and family. It is kept while
 * those stay the same and dropped (not detected yet) when the params change one of them, as the
 * UI drops it on a dataset switch; the UI fills it in again.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const sameInput =
    sameRef(data.inputAnchor, params.inputAnchor) &&
    sameRef(data.filterRef, params.filterRef) &&
    data.presetFamily === (params.presetFamily ?? "standard");
  const { inputFeatures, ...kept } = data;
  return {
    ...kept,
    ...(sameInput && inputFeatures !== undefined && { inputFeatures }),
    // Taken as given: an older template's anchor carries `requireEnrichments`, and stripping
    // it without refs to replace it would drop the dependency.
    inputAnchor: params.inputAnchor,
    filterRef: params.filterRef,
    // Absent in templates written before the field existed: such a block starts unsynced.
    optionalSignalRefs: params.optionalSignalRefs,
    // Absent is unset rather than "": a block made before the label existed holds none, and
    // both read as no label.
    customBlockLabel: params.customBlockLabel,
    presetFamily: params.presetFamily ?? "standard",
    tierMode: params.tierMode ?? "default",
    tier: params.tier,
    weightMode: params.weightMode ?? "default",
    customWeights: params.customWeights,
    ntMutationsCenter: params.ntMutationsCenter,
  };
}

// Internals

// Ignores `requireEnrichments`: it says how the block depends on a dataset, not which one.
const sameRef = (a: PlRef | undefined, b: PlRef | undefined): boolean =>
  a === b || (a !== undefined && b !== undefined && plRefsEqual(a, b, true));
