---
doc_type: short
full_text: sources/2461 - Heuristic-inspired Reasoning Priors Facilitate Data-Efficient Referring Object Detection.md
---

# 2461. Heuristic-inspired Reasoning Priors Facilitate Data-Efficient Referring Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Heuristic-inspired Reasoning Priors Facilitate Data-Efficient Referring Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Heuristic-inspired_Reasoning_Priors_Facilitate_Data-Efficient_Referring_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Heuristic-inspired_Reasoning_Priors_Facilitate_Data-Efficient_Referring_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Most referring object detection (ROD) models, especially the modern grounding detectors, are
designed for data-rich conditions, yet many practical deployments, such as robotics, augmented
reality, and other specialized domains, would face severe label scarcity. In such regimes,
end-to-end grounding detectors need to learn spatial and semantic structure from scratch, wasting
precious samples. We ask a simple question: Can explicit reasoning priors help models learn more
efficiently when data is scarce? To explore this, we first introduce a Data-efficient Referring
Object Detection (De-ROD) task, which is a benchmark protocol for measuring ROD performance in
low-data and few-shot settings. We then propose the HeROD (Heuristic-inspired ROD), a lightweight,
model-agnostic framework that injects explicit, heuristic-inspired spatial and semantic reasoning
priors, which are interpretable signals derived based on the referring phrase, into 3 stages of a
modern DETR-style pipeline: proposal ranking, prediction fusion, and Hungarian matching. By biasing
both training and inference toward plausible candidates, these priors promise to improve label
efficiency and convergence performance. On RefCOCO, RefCOCO+, and RefCOCOg, HeROD consistently
outperforms strong grounding baselines in scarce-label regimes. More broadly, our results suggest
that integrating simple, interpretable reasoning priors provides a practical and extensible path
toward better data-efficient vision-language understanding. Code at:
https://github.com/xuzhang1199/HeROD.

## Key concepts

- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2461 - Heuristic-inspired Reasoning Priors Facilitate Data-Efficient Referring Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xu, Chen, Zhe, Zhang, Jing, Tao, Dacheng

