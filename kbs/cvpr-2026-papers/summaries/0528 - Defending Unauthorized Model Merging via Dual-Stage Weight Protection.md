---
doc_type: short
full_text: sources/0528 - Defending Unauthorized Model Merging via Dual-Stage Weight Protection.md
---

# 0528. Defending Unauthorized Model Merging via Dual-Stage Weight Protection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Defending Unauthorized Model Merging via Dual-Stage Weight Protection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Defending_Unauthorized_Model_Merging_via_Dual-Stage_Weight_Protection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Defending_Unauthorized_Model_Merging_via_Dual-Stage_Weight_Protection_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid proliferation of pretrained models and open repositories has made model merging a
convenient yet risky practice, allowing free-riders to combine fine-tuned models into a new
multi-capability model without authorization. Such unauthorized model merging not only violates
intellectual property rights but also undermines model ownership and accountability. To address this
issue, we present MergeGuard, a proactive dual-stage weight protection framework that disrupts
merging compatibility while maintaining task fidelity. In the first stage, we redistribute
task-relevant information across layers via L2-regularized optimization, ensuring that important
gradients are evenly dispersed. In the second stage, we inject structured perturbations to misalign
task subspaces, breaking curvature compatibility in the loss landscape. Together, these stages
reshape the model's parameter geometry such that merged models collapse into destructive
interference while the protected model remains fully functional. Extensive experiments on both
vision (ViT-L-14) and language (Llama2, Gemma2, Mistral) models demonstrate that MergeGuard reduces
merged model accuracy by up to 90% with less than 1.5% performance loss on the protected model.

## Key concepts

- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0528 - Defending Unauthorized Model Merging via Dual-Stage Weight Protection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Wei-Jia, Tsai, Min-Yan, Lee, Cheng-Yi, Yu, Chia-Mu

