---
doc_type: short
full_text: sources/2110 - Phrase-grounded APO for Improving Chest X-ray Report Generation.md
---

# 2110. Phrase-grounded APO for Improving Chest X-ray Report Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Phrase-grounded APO for Improving Chest X-ray Report Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mahmood_Phrase-grounded_APO_for_Improving_Chest_X-ray_Report_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mahmood_Phrase-grounded_APO_for_Improving_Chest_X-ray_Report_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

The deployment of automatic radiology report generator (RRG) models in clinical workflows is being
hampered by the lack of factual correctness in the produced reports. Existing methods to improve the
report generators use alignment approaches that require pairs of ground truth preferred and
dis-preferred responses. As these are not available at inference time in clinical workflows, new
alignment methods are needed to improve report quality at inference time. In this paper, we present
a new phrase-grounded automatic preference optimization (APO) alignment method which offers such
improvement during inference without needing additional ground truth. Specifically, the method
generates surrogate ground truth preference data for alignment automatically from the RRG model
response itself though fact-checking and LLM-prompted correction. We also develop a novel APO loss
function that combines preference response alignment loss with phrasal grounding loss paying
attention to both the description of the finding and its image location. We show that this method of
alignment, on the average, improves the report quality at inference time by 30-40% across various
SOTA report generators as tested on multi-institutional chest X-ray datasets.

## Key concepts

- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/radiology-report-generation|Radiology Report Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2110 - Phrase-grounded APO for Improving Chest X-ray Report Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mahmood, Raziuddin, Syeda-Mahmood, Tanveer

