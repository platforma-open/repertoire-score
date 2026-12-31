# @platforma-open/milaboratories.repertoire-score.model

## 2.2.1

### Patch Changes

- 41192ed: The score calculation sizes memory from the input. Backends without input-size support retain the 4 GiB request.
- Updated dependencies [41192ed]
  - @platforma-open/milaboratories.repertoire-score.kind@1.3.1

## 2.2.0

### Minor Changes

- ceec61b: The block applies its params itself: a template or a params write sets the dataset, subset, label and scoring recipe, and keeps the table and plot settings.

### Patch Changes

- 545b1ac: Update the Platforma SDK to 1.97.

## 2.1.0

### Minor Changes

- 6b235be: Two Repertoire Score blocks on the same dataset now both appear in the blocks below, each named by its block label.
  Updating re-runs the block and the blocks that use its score.

## 2.0.0

### Minor Changes

- 41e7b29: New repertoire score formulas: after this update the block gives different scores that might result in a different clonotype ranking for the same data.

  - Standard now ranks highest the clonotypes with about 6 nucleotide mutations and few CDR1 + CDR2 amino-acid mutations.
  - Antigen-selected now ranks highest the clonotypes with the most heavy-chain V + J nucleotide mutations and CDR1 + CDR2 amino-acid mutations.
  - Your custom weights and a pinned tier are reset to the new defaults.
  - The block now runs only on MiXCR data with clonotypes assembled by VDJRegion, the only assembly that carries the mutation data the scores need.

### Patch Changes

- Updated dependencies [41e7b29]
  - @platforma-open/milaboratories.repertoire-score.kind@1.3.0

## 1.4.5

### Patch Changes

- Updated dependencies [f1916d1]
  - @platforma-open/milaboratories.repertoire-score.kind@1.2.1

## 1.4.4

## 1.4.3

### Patch Changes

- 4e56a17: Compute the block subtitle's settings part in the model

  The subtitle shows the dataset's (or subset's) label, kept in sync with the result pool and
  written only when it changes, followed by the tier when one is pinned in custom mode. Existing
  blocks show the pinned tier alone (or nothing) until the block is opened. The block's arguments
  do not change, so existing blocks do not become stale.

## 1.4.2

### Patch Changes

- 29c6c31: Update the SDK and build the dataset list with buildDatasetOptions (requireEnrichments: false), replacing the custom merge of datasets and their subset filters. On a subset run, the Distributions and Comparison plots show only the subset's clonotypes.

## 1.4.1

### Patch Changes

- b887d65: Release every package through npm trusted publishing (OIDC) so each package's trusted publisher is used before it expires.

## 1.4.0

### Minor Changes

- e437f17: Update input subset domain annotation

## 1.3.0

### Minor Changes

- 682aa51: Accept filtered inputs

### Patch Changes

- Updated dependencies [682aa51]
  - @platforma-open/milaboratories.repertoire-score.kind@1.2.0

## 1.2.0

### Minor Changes

- 220ad3d: Avoid re-run triggered by moving unrelated blocks

### Patch Changes

- Updated dependencies [220ad3d]
  - @platforma-open/milaboratories.repertoire-score.kind@1.1.0

## 1.1.0

### Minor Changes

- 81d303f: Migrate onto the structurer and take the full SDK upgrade (block-tools 2.14.3, tengo-builder 4.0.23, model 1.83.0, ui-vue 1.83.3).

  Adds the mandatory block kind. Its init-params contract is the input dataset plus the whole scoring recipe, so a project template can seed a pre-configured Repertoire Score block.

## 1.0.1

### Patch Changes

- 114d0de: Migrate to new column access mechanism

## 1.0.0

### Major Changes

- 3513b46: New block release
