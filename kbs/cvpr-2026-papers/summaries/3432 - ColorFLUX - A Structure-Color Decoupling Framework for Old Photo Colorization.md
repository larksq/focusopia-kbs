---
doc_type: short
full_text: sources/3432 - ColorFLUX - A Structure-Color Decoupling Framework for Old Photo Colorization.md
---

# 3432. ColorFLUX: A Structure-Color Decoupling Framework for Old Photo Colorization

**Source type:** CVPR 2026 accepted paper
**Paper title:** ColorFLUX: A Structure-Color Decoupling Framework for Old Photo Colorization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ColorFLUX_A_Structure-Color_Decoupling_Framework_for_Old_Photo_Colorization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ColorFLUX_A_Structure-Color_Decoupling_Framework_for_Old_Photo_Colorization_CVPR_2026_paper.pdf

## Abstract-backed summary

Old photos preserve invaluable historical memories, making their restoration and colorization highly
desirable. While existing restoration models can address some degradation issues like denoising and
scratch removal, they often struggle with accurate colorization.This limitation arises from the
unique degradation inherent in old photos, such as faded brightness and altered color hues, which
are different from modern photo distributions, creating a substantial domain gap during
colorization. In this paper, we propose a novel old photo colorization framework based on the
generative diffusion model FLUX. Our approach introduces a structure-color decoupling strategy that
separates structure preservation from color restoration, enabling accurate colorization of old
photos while maintaining structural consistency. We further enhance the model with a progressive
Direct Preference Optimization (Pro-DPO) strategy, which allows the model to learn subtle color
preferences through coarse-to-fine transitions in color augmentation. Additionally, we address the
limitations of text-based prompts by introducing visual semantic prompts, which extract fine-grained
semantic information directly from old photos, helping to eliminate the color bias inherent in old
photos. Experimental results on both synthetic and real datasets demonstrate that our approach
outperforms existing state-of-the-art colorization methods, including closed-source commercial
models, producing high-quality and vivid colorization.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/3432 - ColorFLUX - A Structure-Color Decoupling Framework for Old Photo Colorization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bingchen, Wang, Zhixin, Li, Fan, Xu, Jiaqi, Guo, Jiaming, Pei, Renjing, Li, Xin, Chen, Zhibo

