---
doc_type: source
venue: CVPR 2026
paper_index: 171
---

# 0171. Learning from Semantic Dictionaries: Discriminative Codebook Contrastive Learning for Unified Visual Representation and Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Estepa_Learning_from_Semantic_Dictionaries_Discriminative_Codebook_Contrastive_Learning_for_Unified_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Estepa_Learning_from_Semantic_Dictionaries_Discriminative_Codebook_Contrastive_Learning_for_Unified_CVPR_2026_paper.pdf
- Authors: Estepa, Imanol G., Rodríguez-de-Vera, Jesús M., Nagarajan, Bhalaji, Radeva, Petia
- Local PDF: not downloaded

## Linked summary

- [[summaries/0171 - Learning from Semantic Dictionaries - Discriminative Codebook Contrastive Learning for Unified Visual Representation and Generation]]

## Concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Discriminative and generative vision models excel in their respective domains but remain
semantically misaligned, hindering progress toward unified visual learning. We introduce LEASE
(LEArning from SEmantic Dictionaries), a self-supervised framework that bridges this gap using a
paired generative-discriminative codebook design. LEASE operates entirely in a discrete token space
produced through a one-time precomputation step, enabling efficient training without data
augmentations, teacher models, or online tokenizers. LEASE integrates two complementary objectives:
a masked token reconstruction loss that captures fine-grained generative detail, and a codebook
contrast loss that aligns encoder features with discriminative semantics via adaptive centroid
weighting. This dual supervision yields a unified latent space that supports both high-quality
generation and strong representation learning.On ImageNet-1K, LEASE achieves state-of-the-art
unified performance, outperforming prior VQGAN-based methods such as MAGE and Sorcen across linear
probing, unconditional generation, few-shot learning, transfer, and robustness benchmarks. It also
competes favorably with domain-specialized contrastive and generative models while surpassing
previous MIM methods. The unsupervised LEASE model can also be extended to conditional generation by
building upon its learned representations, proving competitive with specialized baselines.Overall,
LEASE provides an efficient and effective step toward general-purpose vision models that jointly
understand and generate visual content. Code will be released upon acceptance.

