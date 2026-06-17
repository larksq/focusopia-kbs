---
doc_type: short
full_text: sources/2480 - TimeViper - A Hybrid Mamba-Transformer Vision-Language Model for Efficient Long Video Understanding.md
---

# 2480. TimeViper: A Hybrid Mamba-Transformer Vision-Language Model for Efficient Long Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** TimeViper: A Hybrid Mamba-Transformer Vision-Language Model for Efficient Long Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_TimeViper_A_Hybrid_Mamba-Transformer_Vision-Language_Model_for_Efficient_Long_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_TimeViper_A_Hybrid_Mamba-Transformer_Vision-Language_Model_for_Efficient_Long_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce TimeViper, a hybrid vision-language model designed to tackle challenges of long video
understanding. Processing long videos demands both an efficient model architecture and an effective
mechanism for handling extended temporal contexts. To this end, TimeViper adopts a hybrid
Mamba-Transformer backbone that combines the efficiency of state-space models with the expressivity
of attention mechanisms. Through this hybrid design, we reveal the vision-to-text information
aggregation phenomenon, where information progressively flows from vision tokens to text tokens
across increasing LLM depth, resulting in severe vision token redundancy. Motivated by this
observation, we propose TransV, a token information transfer module that transfers and compresses
vision tokens into instruction tokens while maintaining multimodal understanding capabilities. This
design enables TimeViper to process hour-long videos exceeding thousands of frames. Extensive
experiments across multiple benchmarks demonstrate that TimeViper competes with state-of-the-art
models while reducing inference cost. We further analyze attention behaviors of both Mamba and
Transformer layers, offering new insights into hybrid model interpretability. This work represents
an initial step towards developing, interpreting, and compressing hybrid Mamba-Transformer
architectures.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2480 - TimeViper - A Hybrid Mamba-Transformer Vision-Language Model for Efficient Long Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Boshen, Xiao, Zihan, Li, Jiaze, Ju, Jianzhong, Luo, Zhenbo, Luan, Jian, Jin, Qin

