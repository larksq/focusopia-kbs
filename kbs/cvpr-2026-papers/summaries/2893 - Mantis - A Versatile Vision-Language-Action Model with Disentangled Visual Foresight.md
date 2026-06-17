---
doc_type: short
full_text: sources/2893 - Mantis - A Versatile Vision-Language-Action Model with Disentangled Visual Foresight.md
---

# 2893. Mantis: A Versatile Vision-Language-Action Model with Disentangled Visual Foresight

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mantis: A Versatile Vision-Language-Action Model with Disentangled Visual Foresight
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Mantis_A_Versatile_Vision-Language-Action_Model_with_Disentangled_Visual_Foresight_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Mantis_A_Versatile_Vision-Language-Action_Model_with_Disentangled_Visual_Foresight_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Vision-Language-Action (VLA) models demonstrate that visual signals can
effectively complement sparse action supervisions. However, letting VLA directly predict
high-dimensional visual states can distribute model capacity and incur prohibitive training cost,
while compressing visual states into more compact supervisory signals inevitably incurs information
bottlenecks. Moreover, existing methods often suffer from poor comprehension and reasoning
capabilities due to the neglect of language supervision. This paper introduces Mantis, a novel
framework featuring a Disentangled Visual Foresight (DVF) to tackle these issues. Specifically,
Mantis decouples visual foresight prediction from the backbone with the combination of meta queries
and a diffusion Transformer (DiT) head. With the current visual state provided to the DiT via a
residual connection, a simple next-state prediction objective enables the meta queries to
automatically capture the latent actions that delineate the visual trajectory, and hence boost the
learning of explicit actions. The disentanglement reduces the burden of the VLA backbone, enabling
it to maintain comprehension and reasoning capabilities through language supervision. Empirically,
pretrained on human manipulation videos, robot demonstrations, and image-text pairs, Mantis achieves
a 96.5% success rate on LIBERO benchmark after fine-tuning, surpassing powerful baselines while
exhibiting high convergence speed. Real-world evaluations show that Mantis outperforms \pi_ 0.5 , a
leading open-source VLA model, particularly in instruction-following capability, generalization to
unseen instructions, and reasoning ability. We also introduce the adaptive temporal ensemble (ATE)
strategy to balance computational efficiency and motion stability during inference, yielding the
Mantis-ATE variant, which reduces inference counts by 45% while maintaining performance. We have
released the code and model weights to the open-source community, which are available at
https://github.com/SJTU-DENG-Lab/Mantis.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2893 - Mantis - A Versatile Vision-Language-Action Model with Disentangled Visual Foresight]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yi, Li, Xueqi, Chen, Yiyang, Song, Jin, Wang, Yihan, Xiao, Zipeng, Su, Jiadi, Qiaoben, You, Liu, Pengfei, Deng, Zhijie

