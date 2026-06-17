---
doc_type: short
full_text: sources/2847 - Unpaired Image Deraining Using Reward-Guided Self-Reinforcement Strategy.md
---

# 2847. Unpaired Image Deraining Using Reward-Guided Self-Reinforcement Strategy

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unpaired Image Deraining Using Reward-Guided Self-Reinforcement Strategy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Unpaired_Image_Deraining_Using_Reward-Guided_Self-Reinforcement_Strategy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Unpaired_Image_Deraining_Using_Reward-Guided_Self-Reinforcement_Strategy_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised deraining has attracted attention for its ability to learn the real-world distribution
of rain without paired supervision. However, the lack of strong constraints makes it difficult for
the network to converge, especially with the complex diversity of rain degradation. A key motivation
is that high-quality deraining results occasionally emerge during training, which can be leveraged
to guide the optimization process. To overcome these challenges, we introduce RGSUD (Reward-Guided
Self-Reinforcement Unsupervised Image Deraining), comprising two key stages: reward recycling and
self-reinforcement (SR) training. In the reward recycling stage, we propose an Image Quality
Assessment (IQA)-based dynamic reward recycling mechanism that selects optimal derained outputs
during training and continuously collects high-quality deraining images. In the SR training stage,
we incorporate these rewards into the model's optimization process, constraining the optimization
space and improving alignment between derained outputs and clean images. By leveraging IQA-based
self reinforced loss and dynamically updated rewards, we enhance the quality of synthesized
pseudo-paired data and stabilize the optimization. Extensive experiments demonstrate that our method
achieves SOTA performance across multiple datasets, including paired synthetic, paired real, and
unpaired real images, outperforming existing unsupervised deraining approaches in both subjective
and objective IQA metrics. Additionally, we show that the Self Reinforcement Strategy is adaptable
to other unsupervised deraining methods.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/2847 - Unpaired Image Deraining Using Reward-Guided Self-Reinforcement Strategy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yinghao, Jin, Yeying, Chen, Xiang, Wei, Yanyan, Yan, Ziyang, Fu, Yaowen

