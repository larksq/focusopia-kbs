---
source_original_title: "GIFT: Bootstrapping Image-to-CAD Program Synthesis via Geometric Feedback"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "gift-image-to-cad-b8008d14"
source_nickname: "GIFT Image-to-CAD"
doc_type: short
full_text: sources/gift-image-to-cad-b8008d14.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# GIFT Image-to-CAD

## Overview
GIFT (Geometric Inference Feedback Tuning) is a data augmentation framework for image-to-CAD program synthesis that uses geometric feedback to convert inference-time search into new training data. The paper argues that the main bottleneck in this task is not model capacity, but the lack of diverse, verified examples that align visual geometry with symbolic program syntax.

## Core idea
The method aims to improve CAD program generation from images by making better use of test-time compute. Instead of relying only on limited supervised data or expensive post-training pipelines, GIFT bootstraps additional training samples from model predictions and geometry-based validation.

## Main mechanisms
GIFT combines two complementary strategies:

- **GIFT-REJECT / Soft-Rejection Sampling**: keeps diverse, high-fidelity candidate programs even when they do not exactly match ground truth, as long as they remain geometrically valid.
- **GIFT-FAIL / Failure-Driven Augmentation**: turns near-miss predictions into synthetic training examples, helping the model learn from difficult cases and improve robustness.

Together, these mechanisms use geometric feedback to expand the training set without requiring extra human annotation.

## Findings
The paper reports that GIFT:

- reduces inference compute by about **80%** by amortizing search into model parameters,
- improves **mean IoU by 12%** over a strong supervised baseline,
- stays competitive with more complex multimodal systems,
- does so without specialized architectures or additional manual labeling.

## Why it matters
GIFT is an example of [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] applied to a structured vision-to-program problem. Its key contribution is a feedback loop where geometric consistency becomes a source of supervision, which is closely related to ideas in [[concepts/test-time-compute]], [[concepts/data-augmentation]], and [[concepts/bootstrapping]] for reasoning systems.

## Takeaway
The work suggests that for structured generative tasks like CAD synthesis, improving the quality and diversity of aligned training data may be more important than increasing model size or adding more complex pipelines.

## Related concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/test-time-compute]]
- [[concepts/data-augmentation]]
- [[concepts/bootstrapping]]
- [[concepts/vision-to-program]]

## Related Concepts
- [[concepts/geometric-feedback]]
- [[concepts/search-amortization]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/knowledge-transfer-methods]]
- [[concepts/abstraction-refinement]]
- [[concepts/vision-language-abstraction]]
- [[concepts/property-based-testing]]
- [[concepts/metamorphic-relations]]
- [[concepts/specification-completeness]]
