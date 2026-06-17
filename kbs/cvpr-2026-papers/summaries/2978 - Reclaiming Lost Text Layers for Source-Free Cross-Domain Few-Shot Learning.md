---
doc_type: short
full_text: sources/2978 - Reclaiming Lost Text Layers for Source-Free Cross-Domain Few-Shot Learning.md
---

# 2978. Reclaiming Lost Text Layers for Source-Free Cross-Domain Few-Shot Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reclaiming Lost Text Layers for Source-Free Cross-Domain Few-Shot Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Reclaiming_Lost_Text_Layers_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Reclaiming_Lost_Text_Layers_for_Source-Free_Cross-Domain_Few-Shot_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Source-Free Cross-Domain Few-Shot Learning (SF-CDFSL) focuses on fine-tuning with limited training
data from target domains (e.g., medical or satellite images), where CLIP has recently shown
promising results due to its generalizability to downstream tasks. Current works indicate CLIP's
text encoder is more suitable for cross-domain tasks, however, we find that removing certain middle
layers of the text encoder can effectively improve performance in SF-CDFSL, which we call the Lost
Layers. In this paper, we delve into this phenomenon for a deeper understanding. We discover that
instead of being harmful for the SF-CDFSL task, the information in these layers is actually
beneficial, but visual gaps prevent this useful information from being fully utilized, making these
layers seem redundant.Based on this understanding, unlike current works that simply remove these
layers, we propose a method to teachs the model to re-utilize information in these lost layersat
both the layer and encoder levels, guiding the re-learning of the visual branch under domain shifts.
Our approach effectively addresses the issue of underutilized information in the text encoder.
Extensive experiments across various settings, backbones (CLIP, SigLip, PE-Core), and tasks (4 CDFSL
datasets and 10 Meta-dataset datasets) demonstrate the effectiveness of our method. We will release
the code.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/2978 - Reclaiming Lost Text Layers for Source-Free Cross-Domain Few-Shot Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhenyu, Chen, Guangyao, Zou, Yixiong, Li, Yuhua, Li, Ruixuan

