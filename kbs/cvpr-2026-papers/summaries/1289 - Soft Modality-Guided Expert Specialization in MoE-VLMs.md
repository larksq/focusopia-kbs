---
doc_type: short
full_text: sources/1289 - Soft Modality-Guided Expert Specialization in MoE-VLMs.md
---

# 1289. Soft Modality-Guided Expert Specialization in MoE-VLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Soft Modality-Guided Expert Specialization in MoE-VLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bo_Soft_Modality-Guided_Expert_Specialization_in_MoE-VLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bo_Soft_Modality-Guided_Expert_Specialization_in_MoE-VLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Mixture-of-Experts (MoE) has become a prevalent backbone for large vision-language models (VLMs),
yet how modality-specific signals should guide expert routing remains under-explored. Existing
routing strategies are either hand-crafted or modality-agnostic, relying on idealized priors that
ignore the layer-dependent modality fusion patterns in MoE-VLMs and provide little guidance for
expert specialization. We propose Soft Modality-guided Expert Specialization (SMoES), which consists
of dynamic soft modality scores that capture layer-dependent fusion patterns, an expert binning
mechanism aligned with expert-parallel deployment, and an inter-bin mutual information
regularization that encourages coherent modality specialization. Our method leverages
attention-based or Gaussian-statistics modality scores to optimize mutual information
regularization. Experiments across four MoE-based VLMs and 16 benchmarks demonstrate improvement on
both effectiveness and efficiency: 0.9% and 4.2% average gain on multimodal and language-only tasks,
56.1% reduction in EP communication overhead, and 12.3% throughput improvement under realistic
deployment. These results validate that aligning routing with modality-aware expert specialization
unlocks MoE-VLM capacity and efficiency.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1289 - Soft Modality-Guided Expert Specialization in MoE-VLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bo, Zi-Hao, Li, Yaqian, Hou, Anzhou, Takezoe, Rinyoichi, Zhao, Ertao, Pan, Tianxiang, Yan, Jiale, Guang, Mo, Long, Kaiwen

