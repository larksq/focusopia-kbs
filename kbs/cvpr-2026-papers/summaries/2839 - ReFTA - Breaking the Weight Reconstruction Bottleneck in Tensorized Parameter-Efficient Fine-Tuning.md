---
doc_type: short
full_text: sources/2839 - ReFTA - Breaking the Weight Reconstruction Bottleneck in Tensorized Parameter-Efficient Fine-Tuning.md
---

# 2839. ReFTA: Breaking the Weight Reconstruction Bottleneck in Tensorized Parameter-Efficient Fine-Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReFTA: Breaking the Weight Reconstruction Bottleneck in Tensorized Parameter-Efficient Fine-Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_ReFTA_Breaking_the_Weight_Reconstruction_Bottleneck_in_Tensorized_Parameter-Efficient_Fine-Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_ReFTA_Breaking_the_Weight_Reconstruction_Bottleneck_in_Tensorized_Parameter-Efficient_Fine-Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

Tensor-based methods have attracted growing interest due to their ability to reduce trainable
parameters and offer advantages over matrix-based approaches in parameter-efficient fine-tuning
(e.g., LoRA and PiSSA), particularly in capturing inter-layer correlations. However, directly
applying tensor methods requires repeated reconstruction of model weights during training,
introducing substantial overhead and becoming a key bottleneck for deployment. To address this
limitation, we propose Reconstruction-Free Tensor-Based Adaptation (ReFTA), which offers four
advantages: (1) eliminating weight tensor reconstruction via tensor algebraic properties; (2)
reducing initialization quantization error by fine-tuning only the principal tensor components; (3)
providing a rigorous generalization guarantee rooted in tensor product algebra; and (4) enabling a
unified design controlled by a single tensor rank configuration. Extensive experiments on both image
classification (IC) and natural language understanding (NLU) tasks demonstrate that ReFTA achieves
the best accuracy-efficiency trade-off among all evaluated methods. Across most cases, ReFTA attains
the highest average accuracy with the fewest trainable parameters. On IC tasks with the ViT-Large
model, ReFTA surpasses LoRA by 5.6% in average accuracy, while reducing the number of trainable
parameters by up to 96% compared to LoRA. On NLU tasks with RoBERTa-Large, ReFTA improves the
average accuracy by approximately 5% over most existing methods while using only 86.4% fewer
parameters than LoRA (r=1) and 97.5% fewer than PiSSA. The code is available at
https://github.com/jzheng20/ReFTA.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2839 - ReFTA - Breaking the Weight Reconstruction Bottleneck in Tensorized Parameter-Efficient Fine-Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Jingjing, Tang, Anda, Mao, Qiangqiang, Lin, Zhouchen, Cao, Yankai

