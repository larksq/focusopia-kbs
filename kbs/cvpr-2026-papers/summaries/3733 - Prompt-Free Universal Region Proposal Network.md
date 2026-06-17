---
doc_type: short
full_text: sources/3733 - Prompt-Free Universal Region Proposal Network.md
---

# 3733. Prompt-Free Universal Region Proposal Network

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prompt-Free Universal Region Proposal Network
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Prompt-Free_Universal_Region_Proposal_Network_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Prompt-Free_Universal_Region_Proposal_Network_CVPR_2026_paper.pdf

## Abstract-backed summary

Identifying potential objects is critical for object recognition and analysis across various
computer vision applications. Existing methods typically localize potential objects by relying on
exemplar images, predefined categories, or textual descriptions. However, their reliance on image
and text prompts often limits flexibility, restricting adaptability in real-world scenarios. In this
paper, we introduce a novel Prompt-Free Universal Region Proposal Network (PF-RPN), which identifies
potential objects without relying on external prompts. First, the Sparse Image-Aware Adapter (SIA)
module performs initial localization of potential objects using a learnable query embedding
dynamically updated with visual features. Next, the Cascade Self-Prompt (CSP) module identifies the
remaining potential objects by leveraging the self-prompted learnable embedding, autonomously
aggregating informative visual features in a cascading manner. Finally, the Centerness-Guided Query
Selection (CG-QS) module facilitates the selection of high-quality query embeddings using a
centerness scoring network.Our method can be optimized with limited data (e.g., 5% of MS COCO data)
and applied directly to various object detection application domains for identifying potential
objects without fine-tuning, such as underwater object detection, industrial defect detection, and
remote sensing image object detection. Experimental results across 19 datasets validate the
effectiveness of our method.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3733 - Prompt-Free Universal Region Proposal Network]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Qihong, Liu, Changhan, Zhang, Shaofeng, Li, Wenbin, Fan, Qi, Gao, Yang

