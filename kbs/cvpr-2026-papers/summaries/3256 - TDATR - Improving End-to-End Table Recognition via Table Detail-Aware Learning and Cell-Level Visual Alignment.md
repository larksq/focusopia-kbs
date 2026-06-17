---
doc_type: short
full_text: sources/3256 - TDATR - Improving End-to-End Table Recognition via Table Detail-Aware Learning and Cell-Level Visual Alignment.md
---

# 3256. TDATR: Improving End-to-End Table Recognition via Table Detail-Aware Learning and Cell-Level Visual Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** TDATR: Improving End-to-End Table Recognition via Table Detail-Aware Learning and Cell-Level Visual Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_TDATR_Improving_End-to-End_Table_Recognition_via_Table_Detail-Aware_Learning_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_TDATR_Improving_End-to-End_Table_Recognition_via_Table_Detail-Aware_Learning_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Tables are pervasive in diverse documents, making table recognition (TR) a fundamental task in
document analysis. Existing modular TR pipelines separately model table structure and content,
leading to suboptimal integration and complex workflows.End-to-end approaches rely heavily on
large-scale TR data and struggle in data-constrained scenarios.To address these issues, we propose
TDATR (Table Detail-Aware Table Recognition) improves end-to-end TR through table detail-aware
learning and cell-level visual alignment.TDATR adopts a "perceive-then-fuse" strategy. The model
first performs table detail-aware learning to jointly perceive table structure and content through
multiple structure understanding and content recognition tasks designed under a language modeling
paradigm. These tasks can naturally leverage document data from diverse scenarios to enhance model
robustness.The model then integrates implicit table details to generate structured HTML outputs,
enabling more efficient TR modeling when trained with limited data.Furthermore, we design a
structure-guided cell localization module integrated into the end-to-end TR framework, which
efficiently locates cell and strengthens vision-language alignment. It enhances the interpretability
and accuracy of TR.We achieve state-of-the-art or highly competitive performance on seven benchmarks
without dataset-specific fine-tuning.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/3256 - TDATR - Improving End-to-End Table Recognition via Table Detail-Aware Learning and Cell-Level Visual Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Chunxia, Liu, Chenyu, Xia, Pengcheng, Du, Jun, Yin, Baocai, Yin, Bing, Liu, Cong

