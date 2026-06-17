---
doc_type: short
full_text: sources/3580 - ReasonEdit - Towards Reasoning-Enhanced Image Editing Models.md
---

# 3580. ReasonEdit: Towards Reasoning-Enhanced Image Editing Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReasonEdit: Towards Reasoning-Enhanced Image Editing Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_ReasonEdit_Towards_Reasoning-Enhanced_Image_Editing_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_ReasonEdit_Towards_Reasoning-Enhanced_Image_Editing_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in image editing models have shown remarkable progress. A common architectural
design couples a multimodal large language model (MLLM) encoder with a diffusion decoder, as seen in
systems such as Step1X-Edit and Qwen-Image-Edit, where the MLLM encodes both the reference image and
the instruction but remains frozen during training.In this work, we demonstrate that unlocking the
reasoning capabilities of MLLM can further push the boundaries of editing models. Specifically, we
explore two reasoning mechanisms, thinking and reflection, which enhance instruction understanding
and editing accuracy.Based on that, our proposed framework enables image editing in a
thinking-editing-reflection loop: the thinking mechanism leverages the world knowledge of MLLM to
interpret abstract instructions, while the reflection reviews editing results, automatically
corrects unintended manipulations, and identifies the stopping round.Extensive experiments
demonstrate that our reasoning approach achieves significant performance gains, with improvements of
ImgEdit(+4.4%), GEdit(+3.1%), and Kris(+11.5%) when initializing our DiT from the
Step1X-Edit(ReasonEdit-S), and also outperforms previous open-source methods on both GEdit and Kris
when integrated with Qwen-Image-Edit(ReasonEdit-Q).Code and checkpoints will be open-sourced.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3580 - ReasonEdit - Towards Reasoning-Enhanced Image Editing Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Fukun, Liu, Shiyu, Han, Yucheng, Wang, Zhibo, Xing, Peng, Wang, Rui, Cheng, Wei, Wang, Yingming, Li, Aojie, Yin, Zixin, Chen, Pengtao, Zeng, Xianfang, Yu, Gang, Jiang, Daxin

