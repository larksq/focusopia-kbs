---
doc_type: short
full_text: sources/2723 - UniSER - A Foundation Model for Unified Soft Effects Removal.md
---

# 2723. UniSER: A Foundation Model for Unified Soft Effects Removal

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniSER: A Foundation Model for Unified Soft Effects Removal
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniSER_A_Foundation_Model_for_Unified_Soft_Effects_Removal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_UniSER_A_Foundation_Model_for_Unified_Soft_Effects_Removal_CVPR_2026_paper.pdf

## Abstract-backed summary

Digital images are often degraded by soft effects such as lens flare, haze, shadows, and
reflections, which reduce aesthetics even though the underlying pixels remain partially visible. The
prevailing works address these degradations in isolation, developing highly specialized, specialist
models that lack scalability and fail to exploit the shared underlying essences of these restoration
problems. While specialist models are limited, recent large-scale pretrained generalist models offer
powerful, text-driven image editing capabilities. while recent general-purpose systems (e.g.,
GPT-4o, Flux Kontext, Nano Banana) require detailed prompts and often fail to achieve robust removal
on these fine-grained tasks or preserve identity of the scene. Leveraging the common essence of soft
effects, i.e., semi-transparent occlusions, we introduce a foundational versatile model UniSER,
capable of addressing diverse degradations caused by soft effects within a single framework. Our
methodology centers on curating a massive 3.8M-pair dataset to ensure robustness and generalization,
which includes novel, physically-plausible data to fill critical gaps in public benchmarks, and a
tailored training pipeline that fine-tunes a Diffusion Transformer to learn robust restoration
priors from this diverse data, integrating fine-grained mask and strength controls. This synergistic
approach allows UniSER to significantly outperform both specialist and generalist models, achieving
robust, high-fidelity restoration in the wild.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2723 - UniSER - A Foundation Model for Unified Soft Effects Removal]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jingdong, Zhang, Lingzhi, Liu, Qing, Chiu, Mang Tik, Barnes, Connelly, Wang, Yizhou, You, Haoran, Liu, Xiaoyang, Zhou, Yuqian, Lin, Zhe, Shechtman, Eli, Amirghodsi, Sohrab, Li, Xin, Wang, Wenping, Zhan, Xiaohang

