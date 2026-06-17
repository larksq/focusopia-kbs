---
doc_type: short
full_text: sources/0259 - TF-SSD - A Strong Pipeline via Synergic Mask Filter for Training-free Co-salient Object Detection.md
---

# 0259. TF-SSD: A Strong Pipeline via Synergic Mask Filter for Training-free Co-salient Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** TF-SSD: A Strong Pipeline via Synergic Mask Filter for Training-free Co-salient Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_TF-SSD_A_Strong_Pipeline_via_Synergic_Mask_Filter_for_Training-free_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_TF-SSD_A_Strong_Pipeline_via_Synergic_Mask_Filter_for_Training-free_CVPR_2026_paper.pdf

## Abstract-backed summary

Co-salient Object Detection (CoSOD) aims to segment salient objects that consistently appear across
a group of related images. Despite the notable progress achieved by recent training-based
approaches, they still remain constrained by the closed-set datasets and exhibit limited
generalization. However, few studies explore the potential of Vision Foundation Models (VFMs) to
address CoSOD, which demonstrate a strong generalized ability and robust saliency understanding. In
this paper, we investigate and leverage VFMs for CoSOD, and further propose a novel training-free
method, TF-SSD, through the synergy between SAM and DINO. Specifically, we first utilize SAM to
generate comprehensive raw proposals, which serve as a candidate mask pool. Then, we introduce a
quality mask generator to filter out redundant masks, thereby acquiring a refined mask set. Since
this generator is built upon SAM, it inherently lacks semantic understanding of saliency. To this
end, we adopt an intra-image saliency filter that employs DINO's attention maps to identify visually
salient masks within individual images. Moreover, to extend saliency understanding across group
images, we propose an inter-image prototype selector, which computes similarity scores among
cross-image prototypes to select masks with the highest score. These selected masks serve as final
predictions for CoSOD. Extensive experiments show that our TF-SSD outperforms existing methods
(e.g., 13.7% gains over the recent training-free method). Codes are available at
https://github.com/hzz-yy/TF-SSD.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0259 - TF-SSD - A Strong Pipeline via Synergic Mask Filter for Training-free Co-salient Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Zhijin, Jin, Shuo, Yu, Siyue, Wu, Shuwei, Zhang, Bingfeng, Yu, Li, Xiao, Jimin

