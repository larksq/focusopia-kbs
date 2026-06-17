---
doc_type: short
full_text: sources/1535 - Bootstrap Dynamic-Aware 3D Visual Representation for Scalable Robot Learning.md
---

# 1535. Bootstrap Dynamic-Aware 3D Visual Representation for Scalable Robot Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bootstrap Dynamic-Aware 3D Visual Representation for Scalable Robot Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_Bootstrap_Dynamic-Aware_3D_Visual_Representation_for_Scalable_Robot_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_Bootstrap_Dynamic-Aware_3D_Visual_Representation_for_Scalable_Robot_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite strong results on recognition and segmentation, current 3D visual pre-training methods often
underperform on robotic manipulation. We attribute this gap to two factors: the lack of
state-action-state dynamics modeling and the unnecessary redundancy of explicit geometric
reconstruction. We introduce AFRO, a self-supervised framework that learns dynamics-aware 3D
representations without action or reconstruction supervision. AFRO casts state prediction as a
generative diffusion process and jointly models forward and inverse dynamics in a shared latent
space to capture causal transition structure. To prevent feature leakage in action learning, we
employ feature differencing and inverse-consistency supervision, improving the quality and stability
of visual features. When combined with Diffusion Policy, AFRO substantially increases manipulation
success rates across 16 simulated and 4 real-world tasks, outperforming existing pre-training
approaches. The framework also scales favorably with data volume and task complexity. Qualitative
visualizations indicate that AFRO learns semantically rich, discriminative features, offering an
effective pre-training solution for 3D representation learning in robotics. Project page:
https://kolakivy.github.io/AFRO/

## Key concepts

- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1535 - Bootstrap Dynamic-Aware 3D Visual Representation for Scalable Robot Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Qiwei, Cai, Boyang, Lai, Minghao, Zhuang, Sitong, Lin, Tao, Qin, Yan, Ye, Yixuan, Liang, Jiaming, Xu, Renjing

