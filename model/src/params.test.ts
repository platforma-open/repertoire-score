import type { BlockParams } from "@platforma-open/milaboratories.repertoire-score.kind";
import type { PlRef } from "@platforma-sdk/model";
import { createPlDataTableStateV2 } from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { dataModel, defaultGraphStateHistogram, defaultGraphStateScatter } from "./index";
import { applyParams, templateParams } from "./params";
import type { BlockData } from "./types";

const ref = (blockId: string, name: string, requireEnrichments?: true): PlRef => ({
  __isRef: true,
  blockId,
  name,
  ...(requireEnrichments !== undefined && { requireEnrichments }),
});

const ANCHOR = ref("mixcr", "clones");
const OTHER_ANCHOR = ref("mixcr2", "clones");
const FILTER = ref("labeling", "labels.F");
const PGEN = ref("pgen", "minlog10GenerationProbability");
const CONVERGENCE = ref("convergence", "nbFreq");

const defaults = (): BlockData => dataModel.getDefaultData().data;

/** Params as the block receives them: they cross a JSON boundary, which drops undefined keys. */
const viaJson = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/** A results table the user has looked at: a source shown, its sorting and hidden columns set. */
function tableViewed(): BlockData["tableState"] {
  const state = createPlDataTableStateV2();
  return {
    ...state,
    pTableParams: { ...state.pTableParams, sourceId: "scoreTable", sorting: [], hiddenColIds: [] },
  };
}

/** Every field the params describe set, plus what they do not describe. */
function filled(): BlockData {
  return {
    inputAnchor: ANCHOR,
    filterRef: FILTER,
    optionalSignalRefs: [PGEN, CONVERGENCE],
    inputFeatures: ["ntMutationsDistance", "aaMutationsCDR", "nbFreq"],
    customBlockLabel: "Lead candidates",
    subtitleLabel: "clones / labels.F",
    presetFamily: "antigen-selected",
    tierMode: "custom",
    tier: "2a",
    weightMode: "custom",
    customWeights: { heavyNtMutationsVJ: 2, negLogPgen: 0.75 },
    ntMutationsCenter: 4,
    tableState: tableViewed(),
    graphStateHistogram: { ...defaultGraphStateHistogram(), title: "My histogram" },
    graphStateScatter: { ...defaultGraphStateScatter(), currentTab: "axes" },
  };
}

/** A block whose view state and detection read-out the params must not touch. */
function edited(): BlockData {
  return {
    ...defaults(),
    inputAnchor: ANCHOR,
    inputFeatures: ["ntMutationsDistance"],
    subtitleLabel: "old subtitle",
    graphStateHistogram: { ...defaultGraphStateHistogram(), title: "Kept" },
    graphStateScatter: { ...defaultGraphStateScatter(), title: "Kept too" },
  };
}

/** What `init(params)` gave before the block declared `applyParams`. */
function oldInit(params: BlockParams): BlockData {
  return {
    customBlockLabel: params.customBlockLabel ?? "",
    inputAnchor: params.inputAnchor,
    filterRef: params.filterRef,
    optionalSignalRefs: params.optionalSignalRefs,
    presetFamily: params.presetFamily ?? "standard",
    tierMode: params.tierMode ?? "default",
    tier: params.tier,
    weightMode: params.weightMode ?? "default",
    customWeights: params.customWeights,
    ntMutationsCenter: params.ntMutationsCenter,
    tableState: createPlDataTableStateV2(),
    graphStateHistogram: defaultGraphStateHistogram(),
    graphStateScatter: defaultGraphStateScatter(),
  };
}

const PARAMS: Record<string, BlockParams> = {
  empty: {},
  defaults: templateParams(defaults()),
  filled: templateParams(filled()),
  "dataset only": { inputAnchor: ANCHOR, customBlockLabel: "" },
  "older template": {
    inputAnchor: ref("mixcr", "clones", true),
    customBlockLabel: "",
    presetFamily: "standard",
    tierMode: "custom",
    tier: "3",
  },
  "other dataset": {
    inputAnchor: OTHER_ANCHOR,
    optionalSignalRefs: [],
    customBlockLabel: "Renamed",
    weightMode: "custom",
    customWeights: {},
  },
};

const DATA: Record<string, () => BlockData> = { defaults, filled, edited };

describe("templateParams(applyParams(d, p)) equals templateParams(applyParams(defaults, p))", () => {
  for (const [pName, p] of Object.entries(PARAMS)) {
    for (const [dName, d] of Object.entries(DATA)) {
      test(`${pName} params onto ${dName} data`, () => {
        const params = viaJson(p);
        expect(viaJson(templateParams(applyParams(d(), params)))).toStrictEqual(
          viaJson(templateParams(applyParams(defaults(), params))),
        );
      });
    }
  }
});

describe("applyParams(d, templateParams(d)) equals d", () => {
  const legacy = (): BlockData => {
    // A block made before the custom label existed holds none.
    const { customBlockLabel: _, ...rest } = filled();
    return rest;
  };
  const withEnrichments = (): BlockData => ({
    ...filled(),
    inputAnchor: ref("mixcr", "clones", true),
    optionalSignalRefs: undefined,
  });
  for (const [name, d] of Object.entries({ ...DATA, legacy, withEnrichments })) {
    test(`${name} data`, () => {
      expect(viaJson(applyParams(d(), viaJson(templateParams(d()))))).toStrictEqual(viaJson(d()));
    });
  }
});

describe("data from params", () => {
  for (const name of ["defaults", "filled", "dataset only", "older template", "other dataset"]) {
    test(`equals what init(params) gave, for ${name} params`, () => {
      const params = viaJson(PARAMS[name]);
      expect(viaJson(applyParams(defaults(), params))).toStrictEqual(viaJson(oldInit(params)));
    });
  }
});

test("params without a label leave it unset, where init gave an empty one", () => {
  const { customBlockLabel, ...rest } = applyParams(defaults(), viaJson(PARAMS.empty));
  expect(customBlockLabel).toBeUndefined();
  expect(viaJson(rest)).toStrictEqual(viaJson({ ...oldInit({}), customBlockLabel: undefined }));
});

describe("applyParams onto a live block", () => {
  test("writes every field the params describe and keeps the view state", () => {
    const params = viaJson(PARAMS["other dataset"]);
    const next = applyParams(filled(), params);
    expect(next).toMatchObject(params);
    expect(next.filterRef).toBeUndefined();
    expect(next.presetFamily).toBe("standard");
    expect(next.tierMode).toBe("default");
    expect(next.tier).toBeUndefined();
    expect(next.ntMutationsCenter).toBeUndefined();
    expect(next.tableState).toEqual(filled().tableState);
    expect(next.graphStateHistogram).toEqual(filled().graphStateHistogram);
    expect(next.graphStateScatter).toEqual(filled().graphStateScatter);
    expect(next.subtitleLabel).toBe(filled().subtitleLabel);
  });

  test("keeps the detected features while dataset, subset and family stay", () => {
    const params = viaJson({ ...templateParams(filled()), customWeights: { negLogPgen: 1 } });
    expect(applyParams(filled(), params).inputFeatures).toEqual(filled().inputFeatures);
  });

  test("keeps them when only `requireEnrichments` differs", () => {
    const params = viaJson({
      ...templateParams(filled()),
      inputAnchor: ref("mixcr", "clones", true),
    });
    expect(applyParams(filled(), params).inputFeatures).toEqual(filled().inputFeatures);
  });

  test.each<[string, Partial<BlockParams>]>([
    ["dataset", { inputAnchor: OTHER_ANCHOR }],
    ["subset", { filterRef: undefined }],
    ["family", { presetFamily: "standard" }],
  ])("drops the detected features when the %s changes", (_, change) => {
    const params = viaJson({ ...templateParams(filled()), ...change });
    expect(applyParams(filled(), params).inputFeatures).toBeUndefined();
  });
});
