---
doc_type: source
venue: CVPR 2026
paper_index: 993
---

# 0993. Learning from Itself: Mining Internal Knowledge from Vision Language Models for Continual Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gong_Learning_from_Itself_Mining_Internal_Knowledge_from_Vision_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gong_Learning_from_Itself_Mining_Internal_Knowledge_from_Vision_Language_Models_CVPR_2026_paper.pdf
- Authors: Gong, Yizheng, Yu, Siyue, Al-Nuaimy, Waleed, Xiao, Jimin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0993 - Learning from Itself - Mining Internal Knowledge from Vision Language Models for Continual Learning]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-language models like CLIP excel at zero-shot recognition but struggle with continual learning
due to two critical issues: (1) severe distribution gap between pretraining captions and
post-training class names, and (2) performance mismatch between vision-only and dual-encoder
approaches--vision-only methods achieve 20% higher accuracy on fine-grained tasks while CLIP
dominates on natural images. We propose Learning from Itself (LfI), which mines CLIP's internal
knowledge to address both challenges. First, we generate pseudo-captions by optimizing learnable
tokens to minimize CLIP's contrastive loss, creating auxiliary training signals that bridge the
pretraining-finetuning distribution gap without external models. Second, we introduce adaptive
mutual distillation that dynamically weights knowledge transfer between CLIP's text encoder and a
temporary vision classifier based on their instantaneous performance--stronger branches teach more,
weaker ones learn more. At inference, only the original CLIP architecture is used, having absorbed
discriminative knowledge from both branches. LfI achieves state-of-the-art results across multiple
continual learning benchmarks, demonstrating that CLIP can effectively teach itself to continually
learn new tasks. Code is available at: https://github.com/jordangong/continual-learning.

