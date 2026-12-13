---
"@platforma-open/milaboratories.repertoire-score": patch
"@platforma-open/milaboratories.repertoire-score.workflow": patch
"@platforma-open/milaboratories.repertoire-score.model": patch
"@platforma-open/milaboratories.repertoire-score.ui": patch
"@platforma-open/milaboratories.repertoire-score.kind": patch
---

The score computation requests memory from the size of its input instead of a fixed 4 GiB, so large clonotype sets no longer run out of memory.
