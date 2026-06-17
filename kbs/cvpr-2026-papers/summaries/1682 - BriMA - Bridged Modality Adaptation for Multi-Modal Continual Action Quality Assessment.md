---
doc_type: short
full_text: sources/1682 - BriMA - Bridged Modality Adaptation for Multi-Modal Continual Action Quality Assessment.md
---

# 1682. BriMA: Bridged Modality Adaptation for Multi-Modal Continual Action Quality Assessment

**Source type:** CVPR 2026 accepted paper
**Paper title:** BriMA: Bridged Modality Adaptation for Multi-Modal Continual Action Quality Assessment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_BriMA_Bridged_Modality_Adaptation_for_Multi-Modal_Continual_Action_Quality_Assessment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_BriMA_Bridged_Modality_Adaptation_for_Multi-Modal_Continual_Action_Quality_Assessment_CVPR_2026_paper.pdf

## Abstract-backed summary

Action Quality Assessment (AQA) aims to score how well an action is performed and is widely used in
sports analysis, rehabilitation assessment, and human skill evaluation. Multi-modal AQA has recently
achieved strong progress by leveraging complementary visual and kinematic cues, yet real-world
deployments often suffer from non-stationary modality imbalance, where certain modalities become
missing or intermittently available due to sensor failures or annotation gaps. Existing continual
AQA methods overlook this issue and assume that all modalities remain complete and stable throughout
training, which restricts their practicality. To address this challenge, we introduce Bridged
Modality Adaptation (BriMA), an innovative approach to multi-modal continual AQA under
modality-missing conditions. BriMA consists of a memory-guided bridging imputation module that
reconstructs missing modalities using both task-agnostic and task-specific representations, and a
modality-aware replay mechanism that prioritizes informative samples based on modality distortion
and distribution drift. Experiments on three representative multi-modal AQA datasets (RG, Fis-V, and
FS1000) show that BriMA consistently improves performance under different modality-missing
conditions, achieving 6--8% higher correlation and 12--15% lower error on average. These results
demonstrate a step toward robust multi-modal AQA systems under real-world deployment constraints.
Our code is available at https://github.com/ZhouKanglei/BriMA.

## Key concepts

- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1682 - BriMA - Bridged Modality Adaptation for Multi-Modal Continual Action Quality Assessment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Kanglei, Li, Chang, Pan, Qingyi, Wang, Liyuan

