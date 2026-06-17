---
doc_type: short
full_text: sources/3581 - PromptEnhancer - Taming Your Rewriter for Text-to-Image Generation via Fine-Grained Reward.md
---

# 3581. PromptEnhancer: Taming Your Rewriter for Text-to-Image Generation via Fine-Grained Reward

**Source type:** CVPR 2026 accepted paper
**Paper title:** PromptEnhancer: Taming Your Rewriter for Text-to-Image Generation via Fine-Grained Reward
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PromptEnhancer_Taming_Your_Rewriter_for_Text-to-Image_Generation_via_Fine-Grained_Reward_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PromptEnhancer_Taming_Your_Rewriter_for_Text-to-Image_Generation_via_Fine-Grained_Reward_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent text-to-image (T2I) diffusion models have achieved impressive progress in generating
high-fidelity images, yet they often fail to faithfully follow complex user prompts, especially in
attribute binding, negation, and compositional reasoning. To address this limitation, we propose
PromptEnhancer, a universal prompt rewriting framework that improves prompt interpretability for any
pre-trained T2I model. PromptEnhancer is trained through a multi-stage pipeline. We first perform
supervised fine-tuning on chain-of-thought-style rewriting data to endow the rewriter with
structured prompt analysis and rewriting capabilities. We then introduce AlignEvaluator, a
task-specific reward model that provides explicit and fine-grained feedback based on a taxonomy of
common T2I failure modes, and further optimize the rewriter with reinforcement learning. This design
enables the rewriter to produce prompts that are more precise, semantically complete, and easier for
T2I models to follow. To support evaluation, we also construct a comprehensive human-aligned
benchmark covering diverse semantic and compositional challenges. Extensive experiments show that
PromptEnhancer consistently improves image-text alignment across multiple T2I models and
significantly enhances prompt fidelity on challenging cases.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3581 - PromptEnhancer - Taming Your Rewriter for Text-to-Image Generation via Fine-Grained Reward]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Linqing, Xu, Zhiyong, Xing, Ximing, Cheng, Yiji, Zhao, Zhiyuan, Li, Donghao, Hang, Tiankai, Li, Zhenxi, Tao, Jiale, Wang, Qixun, Li, Ruihuang, Chen, Comi, Li, Xin, Wu, Mingrui, Deng, Xinchi, Gu, Shuyang, Wang, Chunyu, Lu, Qinglin

