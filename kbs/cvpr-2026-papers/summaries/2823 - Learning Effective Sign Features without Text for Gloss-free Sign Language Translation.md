---
doc_type: short
full_text: sources/2823 - Learning Effective Sign Features without Text for Gloss-free Sign Language Translation.md
---

# 2823. Learning Effective Sign Features without Text for Gloss-free Sign Language Translation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Effective Sign Features without Text for Gloss-free Sign Language Translation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gan_Learning_Effective_Sign_Features_without_Text_for_Gloss-free_Sign_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gan_Learning_Effective_Sign_Features_without_Text_for_Gloss-free_Sign_Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-supervised learning (SSL) has achieved remarkable success across both NLP and CV domains.
However, sign language translation (SLT) models still heavily rely on gloss annotations in
gloss-based SLT or text annotations in gloss-free SLT (GFSLT) during pretraining, aiming to ensure
that the backbone provides effective sign language (SL) features for the translation model. Such
reliance restricts the scalability and generalization ability of the SLT model. One natural question
arises: Can existing SSL methods be directly applied to the SL domain to train an effective sign
feature extractor for downstream GFSLT tasks, eliminating the need for text annotations? In this
paper, we propose a simple yet effective pretraining framework with two goals: (1) decoupling the
pretraining process from gloss or text annotations, relying purely on sign frames; and (2) only
global frames are required during inference for simplicity. We show that directly applying existing
SSL methods yields suboptimal performance, as SL features involve subtle motion patterns and
discriminative cues that are often confined to local regions. To achieve this, we introduce
SignDINO, a simple yet effective sign-aware DINO training strategy that learns effective and
semantically meaningful representations from global frames without any textual supervision.
Specifically, a student-teacher architecture is employed, where the teacher model receives the
global sign frame, while the student model learns from masked local views that preserve only the
hand and facial regions. Such a simple design encourages the model to infer global semantics from
discriminative local cues, allowing the teacher model to extract SL-related feature during inference
solely based on global views. Extensive experiments on public SL datasets show that SignDINO
achieves highly competitive performance on the GFSLT task without relying on extra cues or
additional SL-related pretraining.

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2823 - Learning Effective Sign Features without Text for Gloss-free Sign Language Translation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gan, Shiwei, Liu, Xiao, Yin, Yafeng, Liu, Nan, Liu, Kuizhuang, Tuerdaken, Desibieer, Jiang, Zhiwei, Xie, Lei, Lu, Sanglu, Wen, Hongkai

