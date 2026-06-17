---
source_original_title: "AdaptDiff: Adaptive Guidance in Diffusion Models for Diverse and Identity-Consistent Face Synthesis (Student Abstract)"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "adaptdiff-identity-guidance-dba98c4d"
source_nickname: "AdaptDiff Identity Guidance"
doc_type: short
full_text: sources/adaptdiff-identity-guidance-dba98c4d.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# AdaptDiff Identity Guidance

## Summary
AdaptDiff proposes a **dynamic weighting scheme** for the negative condition in classifier-free guidance during diffusion sampling. The goal is to generate **synthetic face images** that remain **identity-consistent** while also becoming **more diverse** across samples.

## Key ideas
- **Identity-conditioned diffusion** can preserve a person's identity across generated samples.
- Adding a **negative condition** during sampling helps suppress undesired attributes and improve separability.
- Instead of using a fixed negative-guidance weight, AdaptDiff **adapts the weight לאורך the sampling trajectory**.
- The method exploits the fact that **positive and negative conditions are useful at different stages** of generation.

## Main contribution
The abstract’s central contribution is a **trajectory-aware guidance schedule** that dynamically balances positive and negative conditioning to improve the tradeoff between **diversity** and **identity consistency**.

## Why it matters
This work is relevant to broader themes of [[concepts/compositional-generation]], [[concepts/guidance-scheduling]], and [[concepts/representation-control]] because it shows how a generation process can be controlled more finely by adjusting conditioning over time rather than relying on a single static setting.

## Notes
- The document is a **student abstract**.
- The focus is on **face synthesis** rather than symbolic reasoning directly, but it fits the broader topic stream through its emphasis on adaptive control and structured generation.
- The abstract does not report detailed experiments in the provided text, only the proposed method and its intended effect.

## Source metadata
- Authors: Eduarda Caldeira, Tahar Chettaoui, Naser Damer, Fadi Boutros
- Published: 2026-01-14
- ArXiv: 2603.29569v1

## Related Concepts
- [[concepts/trajectory-aware-conditioning]]
- [[concepts/constraint-guided-generation]]
- [[concepts/execution-centric-data-curation]]
- [[concepts/search-under-verification]]
