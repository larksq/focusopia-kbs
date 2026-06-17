---
doc_type: short
full_text: sources/2142 - Test-Time Perturbation Tuning with Delayed Feedback for Vision-Language-Action Models.md
---

# 2142. Test-Time Perturbation Tuning with Delayed Feedback for Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Test-Time Perturbation Tuning with Delayed Feedback for Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zang_Test-Time_Perturbation_Tuning_with_Delayed_Feedback_for_Vision-Language-Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zang_Test-Time_Perturbation_Tuning_with_Delayed_Feedback_for_Vision-Language-Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action models (VLAs) achieve remarkable performance in sequential decision-making
but remain fragile to subtle environmental shifts, such as small changes in object pose. We
attribute this brittleness to trajectory overfitting, where VLAs over-attend to the spurious
correlation between actions and entities, then reproduce memorized action patterns. We propose
Perturbation learning with Delayed Feedback (PDF), a verifier-free test-time adaptation framework
that improves decision performance without fine-tuning the base model. PDF mitigates the spurious
correlation through uncertainty-based data augmentation and action voting, while an adaptive
scheduler allocates augmentation budgets to balance performance and efficiency. To further improve
stability, PDF learns a lightweight perturbation module that retrospectively adjusts action logits
guided by delayed feedback, correcting overconfidence issue. Experiments on LIBERO (+7.4% success
rate) and Atari (+10.3 human normalized score) demonstrate consistent gains of PDF in task success
over vanilla VLA and VLA with test-time adaptation, establishing a practical path toward reliable
test-time adaptation in multimodal decision-making agents.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2142 - Test-Time Perturbation Tuning with Delayed Feedback for Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zang, Zehua, Wang, Xi, Sun, Fuchun, Xu, Xiao, Liu, Lixiang, Zhou, Jiahuan, Li, Jiangmeng

