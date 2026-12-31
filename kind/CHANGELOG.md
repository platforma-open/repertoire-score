# @platforma-open/milaboratories.repertoire-score.kind

## 1.3.1

### Patch Changes

- 41192ed: The score calculation sizes memory from the input. Backends without input-size support retain the 4 GiB request.

## 1.3.0

### Minor Changes

- 41e7b29: New repertoire score formulas: after this update the block gives different scores that might result in a different clonotype ranking for the same data.

  - Standard now ranks highest the clonotypes with about 6 nucleotide mutations and few CDR1 + CDR2 amino-acid mutations.
  - Antigen-selected now ranks highest the clonotypes with the most heavy-chain V + J nucleotide mutations and CDR1 + CDR2 amino-acid mutations.
  - Your custom weights and a pinned tier are reset to the new defaults.
  - The block now runs only on MiXCR data with clonotypes assembled by VDJRegion, the only assembly that carries the mutation data the scores need.

## 1.2.1

### Patch Changes

- f1916d1: Bump the kind version. A comment in the kind source changed without a version bump. The registry keeps a published kind version immutable by source hash, so republishing 1.2.0 with different content failed and blocked the block release.

## 1.2.0

### Minor Changes

- 682aa51: Accept filtered inputs

## 1.1.0

### Minor Changes

- 220ad3d: Avoid re-run triggered by moving unrelated blocks
