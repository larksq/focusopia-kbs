---
doc_type: short
full_text: sources/0547 - VO-DP - Semantic-Geometric Adaptive Diffusion Policy for Vision-Only Robotic Manipulation.md
---

# 0547. VO-DP: Semantic-Geometric Adaptive Diffusion Policy for Vision-Only Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VO-DP: Semantic-Geometric Adaptive Diffusion Policy for Vision-Only Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.15530v4
- PDF: https://arxiv.org/pdf/2510.15530v4

## Abstract-backed summary

In the context of imitation learning, visuomotor-based diffusion policy learning is one of the main
directions in robotic manipulation. Most of these approaches rely on point clouds as observation
inputs and construct scene representations through point clouds feature learning, which enables them
to achieve remarkable accuracy. However, the existing literature lacks an in-depth exploration of
vision-only solutions that have significant potential. In this paper, we propose a Vision-Only and
single-view Diffusion Policy learning method (VO-DP) that leverages pretrained visual foundation
models to achieve effective fusion of semantic and geometric features. We utilize intermediate
features from VGGT incorporating semantic features from DINOv2 and geometric features from
Alternating Attention blocks. Features are fused via cross-attention and spatially compressed with a
CNN to form the input to the policy head. Extensive experiments demonstrate that VO-DP not only
outperforms the vision-only baseline DP significantly but also exhibits distinct performance trends
against the point cloud-based method DP3: in simulation tasks, VO-DP achieves an average success
rate of 64.6% on par with DP3 64.0% and far higher than DP 34.8%, while in real-world tasks, it
reaches 87.9%, outperforming both DP3 67.5% and DP 11.2% by a notable margin. Further robustness
evaluations confirm that VO-DP remains highly stable under varying conditions including color, size,
background, and lighting. Lastly, we open-source a training library for robotic manipulation. Built
on Accelerate, this library supports multi-machine and multi-GPU parallel training, as well as mixed
precision training. It is compatible with visuomotor policies such as DP, DP3 and VO-DP, and also
supports the RoboTwin simulator.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0547 - VO-DP - Semantic-Geometric Adaptive Diffusion Policy for Vision-Only Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zehao Ni, Yonghao He, Lingfeng Qian, Jilei Mao, Fa Fu, Wei Sui, Hu Su, Junran Peng, Zhipeng Wang, Bin He

