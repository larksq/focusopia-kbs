---
doc_type: source
venue: CVPR 2026
paper_index: 167
---

# 0167. WeMMU: Enhanced Bridging of Vision-Language Models and Diffusion Models via Noisy Query Tokens

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_WeMMU_Enhanced_Bridging_of_Vision-Language_Models_and_Diffusion_Models_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_WeMMU_Enhanced_Bridging_of_Vision-Language_Models_and_Diffusion_Models_via_CVPR_2026_paper.pdf
- Authors: Yang, Jian, Yin, Dacheng, He, Xiaoxuan, Li, Yong, Rao, Fengyun, Lyu, Jing, Zhai, Wei, Cao, Yang, Zha, Zheng-Jun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0167 - WeMMU - Enhanced Bridging of Vision-Language Models and Diffusion Models via Noisy Query Tokens]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent progress in multimodal large language models (MLLMs) has highlighted the challenge of
efficiently bridging pre-trained Vision-Language Models (VLMs) with Diffusion Models. While methods
using a fixed number of learnable query tokens offer computational efficiency, they suffer from task
generalization collapse, failing to adapt to new tasks that are distant from their pre-training
tasks. To overcome this, we propose Noisy Query Tokens, which learn a distributed representation
space between the VLM and Diffusion Model via end-to-end optimization, enhancing continual learning.
Additionally, we introduce a VAE branch with linear projection to recover fine-grained image
details. Experimental results confirm our approach mitigates generalization collapse and enables
stable continual learning across diverse tasks.

