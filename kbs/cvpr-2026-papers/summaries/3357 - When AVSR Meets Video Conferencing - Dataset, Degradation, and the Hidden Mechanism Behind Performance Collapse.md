---
doc_type: short
full_text: sources/3357 - When AVSR Meets Video Conferencing - Dataset, Degradation, and the Hidden Mechanism Behind Performance Collapse.md
---

# 3357. When AVSR Meets Video Conferencing: Dataset, Degradation, and the Hidden Mechanism Behind Performance Collapse

**Source type:** CVPR 2026 accepted paper
**Paper title:** When AVSR Meets Video Conferencing: Dataset, Degradation, and the Hidden Mechanism Behind Performance Collapse
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_When_AVSR_Meets_Video_Conferencing_Dataset_Degradation_and_the_Hidden_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_When_AVSR_Meets_Video_Conferencing_Dataset_Degradation_and_the_Hidden_CVPR_2026_paper.pdf

## Abstract-backed summary

Audio-Visual Speech Recognition (AVSR) has achieved remarkable progress in offline conditions, yet
its robustness in real-world video conferencing (VC) remains largely unexplored. This paper presents
the first systematic evaluation of state-of-the-art AVSR models across mainstream VC platforms,
revealing severe performance degradation caused by transmission distortions and spontaneous human
hyper-expression. To address this gap, we construct MLD-VC, the first multimodal dataset tailored
for VC, comprising 31 speakers, 22.79 hours of audio-visual data, and explicit use of the Lombard
effect to enhance human hyper-expression. Through comprehensive analysis, we find that speech
enhancement algorithms are the primary source of distribution shift, which alters the first and
second formants of audio. Interestingly, we find that the distribution shift induced by the Lombard
effect closely resembles that introduced by speech enhancement, which explains why models trained on
Lombard data exhibit greater robustness in VC. Fine-tuning AVSR models on MLD-VC mitigates this
issue, achieving an average 17.5% reduction in CER across several VC platforms. Our findings and
dataset provide a foundation for developing more robust and generalizable AVSR systems in real-world
video conferencing. MLD-VC is available at https://huggingface.co/datasets/nccm2p2/MLD-VC.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/3357 - When AVSR Meets Video Conferencing - Dataset, Degradation, and the Hidden Mechanism Behind Performance Collapse]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yihuan, Xue, Jun, Jiajun, Liu, Li, Daixian, Zhang, Tong, Yi, Zhuolin, Ren, Yanzhen, Li, Kai

