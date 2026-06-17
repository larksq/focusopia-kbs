---
doc_type: short
full_text: sources/3446 - Compositional Text-to-Image Generation Via Region-aware Bimodal Direct Preference Optimization.md
---

# 3446. Compositional Text-to-Image Generation Via Region-aware Bimodal Direct Preference Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Compositional Text-to-Image Generation Via Region-aware Bimodal Direct Preference Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Compositional_Text-to-Image_Generation_Via_Region-aware_Bimodal_Direct_Preference_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Compositional_Text-to-Image_Generation_Via_Region-aware_Bimodal_Direct_Preference_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the rapid progress of text-to-image (T2I) models, generating images that accurately reflect
complex compositional prompts (covering attribute bindings, object relationships, counting) still
remains challenging. To address this, we propose BIDPO, a framework to enhance T2I model's
capability of compositional text-to-image generation. We begin by introducing an carefully designed
pipeline to construct a large-scale preference dataset, BICOMP, with strictly quality control. Then,
we extend Diffusion DPO to jointly optimize image and text preferences, which is shown to greatly
effective in improving the models to follow complex text prompt in generation. To further enhance
the models for fine-grained alignment, we employ a region-level guidance method to focus on regions
relevant to compositional concepts. Experimental results demonstrate that our BIDPO substantially
improves compositional fidelity, consistently outperforming prior methods across multiple
benchmarks. Our approach highlights the potential of preference-based fine-tuning for complex
text-to-image tasks, offering a flexible and scalable alternative to existing techniques. Code is
available at https://github.com/anzeameol/BiDPO.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3446 - Compositional Text-to-Image Generation Via Region-aware Bimodal Direct Preference Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zhuohan, Peng, Wujian, Chen, Yitong, Wu, Zuxuan

