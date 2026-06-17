---
doc_type: short
full_text: sources/1724 - Unlearning without Forgetting - Securely Removing Targeted Concepts from Large-Scale Vision-Language Open-Vocabulary Detectors.md
---

# 1724. Unlearning without Forgetting: Securely Removing Targeted Concepts from Large-Scale Vision-Language Open-Vocabulary Detectors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlearning without Forgetting: Securely Removing Targeted Concepts from Large-Scale Vision-Language Open-Vocabulary Detectors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Unlearning_without_Forgetting_Securely_Removing_Targeted_Concepts_from_Large-Scale_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Unlearning_without_Forgetting_Securely_Removing_Targeted_Concepts_from_Large-Scale_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary detectors (OvOD) inherit tightly coupled cross-modal knowledge from web-scale
pretraining, creating privacy, copyright, and compliance risks. Existing machine unlearning methods
face geometric entanglement interference in OvOD: forgetting updates inevitably distort preserved
knowledge due to shared semantic factors in decomposable embeddings. We introduce SafeDetect, a
geometrically constrained unlearning framework that constructs a null-space from preserved knowledge
embeddings offline, then constrains parameter updates to this orthogonal complement, mathematically
preventing interference with retained concepts. Forgetting is achieved through a one-step mean-flow
objective that drives forgotten concepts toward non-detectable, while multimodal decoupling prevents
cross-modal recovery. We establish UOD-Bench, the first unified benchmark for OvOD unlearning,
featuring 14.7K images with 67.3K region-phrase pairs across three tasks. Extensive experiments
across UOD-Bench and standard benchmarks with diverse architectures (e.g., GroundingDINO, LLM-Det)
demonstrate that SafeDetect achieves superior forgetting efficacy (64.75% improvement over NPO)
while maintaining stable retention performance and significantly better zero-shot generalization,
with 1.5x faster convergence than iterative methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/1724 - Unlearning without Forgetting - Securely Removing Targeted Concepts from Large-Scale Vision-Language Open-Vocabulary Detectors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zhongze, Su, Xiu, Yang, Feng, Niu, Dan, You, Shan, Luo, Yueyi, Long, Jun

