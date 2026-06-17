---
doc_type: short
full_text: sources/2190 - EW-DETR - Evolving World Object Detection via Incremental Low-Rank DEtection TRansformer.md
---

# 2190. EW-DETR: Evolving World Object Detection via Incremental Low-Rank DEtection TRansformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** EW-DETR: Evolving World Object Detection via Incremental Low-Rank DEtection TRansformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Monga_EW-DETR_Evolving_World_Object_Detection_via_Incremental_Low-Rank_DEtection_TRansformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Monga_EW-DETR_Evolving_World_Object_Detection_via_Incremental_Low-Rank_DEtection_TRansformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Real-world object detection must operate in evolving environments where new classes emerge, domains
shift, and unseen objects must be identified as unknown--all without accessing prior data. We
introduce Evolving World Object Detection (EWOD), a paradigm coupling incremental learning, domain
adaptation, and unknown detection under exemplar-free constraints. To tackle EWOD, we propose
EW-DETR framework that augments DETR-based detectors with three synergistic modules: Incremental
LoRA Adapters for exemplar-free incremental learning under evolving domains; a Query-Norm Objectness
Adapter that decouples objectness-aware features from DETR decoder queries; and Entropy-Aware
Unknown Mixing for calibrated unknown detection. This framework generalises across DETR-based
detectors, enabling state-of-the-art RF-DETR to operate effectively in evolving-world settings. We
also introduce FOGS (Forgetting, Openness, Generalisation Score) to holistically evaluate
performance across these dimensions. Extensive experiments on Pascal Series and Diverse Weather
benchmarks show EW-DETR outperforms other methods, improving FOGS by 57.24%.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/2190 - EW-DETR - Evolving World Object Detection via Incremental Low-Rank DEtection TRansformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Monga, Munish, Chudasama, Vishal, Wasnik, Pankaj, Jawahar, C.V.

